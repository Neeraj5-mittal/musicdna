import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User.model';
import { SpotifyProfile } from '../models/SpotifyProfile.model';
import { SpotifyService } from '../services/spotify.service';
import jwt from 'jsonwebtoken';
import { logger } from '../utils/logger';

const SPOTIFY_SCOPES = [
  'user-read-private',
  'user-read-email',
  'user-top-read',
  'user-read-recently-played',
  'user-library-read',
].join(' ');

export class AuthController {
  
  static getSpotifyLoginUrl = (req: Request, res: Response) => {
    const state = Math.random().toString(36).substring(7);
    const authUrl = `https://accounts.spotify.com/authorize?` + new URLSearchParams({
      response_type: 'code',
      client_id: process.env.SPOTIFY_CLIENT_ID as string,
      scope: SPOTIFY_SCOPES,
      redirect_uri: process.env.SPOTIFY_REDIRECT_URI as string,
      state: state
    }).toString();

    res.success({ url: authUrl });
  };

  static spotifyCallback = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { code, error } = req.query;

      if (error) {
        return res.redirect(`${process.env.FRONTEND_URL}/login?error=access_denied`);
      }

      if (!code) {
        return res.redirect(`${process.env.FRONTEND_URL}/login?error=no_code`);
      }

      // Exchange code for tokens
      const tokenData = await SpotifyService.getTokensFromCode(code as string);
      
      // Get user profile from Spotify
      const spotifyUser = await SpotifyService.getCurrentUserProfile(tokenData.access_token);

      // Find or create User
      let user = await User.findOne({ spotifyId: spotifyUser.id });
      
      if (!user) {
        user = await User.create({
          spotifyId: spotifyUser.id,
          email: spotifyUser.email,
          displayName: spotifyUser.display_name || spotifyUser.id,
          avatarUrl: spotifyUser.images?.[0]?.url,
          country: spotifyUser.country,
          product: spotifyUser.product,
          followers: spotifyUser.followers?.total || 0,
        });
      } else {
        // Update user details on login
        user.displayName = spotifyUser.display_name || spotifyUser.id;
        user.avatarUrl = spotifyUser.images?.[0]?.url;
        user.product = spotifyUser.product;
        user.lastLoginAt = new Date();
        await user.save();
      }

      // Find or update Spotify Profile (tokens)
      let profile = await SpotifyProfile.findOne({ userId: user._id });
      if (!profile) {
        await SpotifyProfile.create({
          userId: user._id,
          spotifyId: spotifyUser.id,
          accessToken: tokenData.access_token,
          refreshToken: tokenData.refresh_token,
          tokenExpiresAt: new Date(Date.now() + tokenData.expires_in * 1000),
          scope: tokenData.scope
        });
      } else {
        profile.accessToken = tokenData.access_token;
        if (tokenData.refresh_token) profile.refreshToken = tokenData.refresh_token;
        profile.tokenExpiresAt = new Date(Date.now() + tokenData.expires_in * 1000);
        profile.scope = tokenData.scope;
        await profile.save();
      }

      // Generate JWT for our app
      const appToken = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET as string,
        { expiresIn: (process.env.JWT_EXPIRES_IN || '7d') as any }
      );

      // Set HttpOnly Cookie
      res.cookie('accessToken', appToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        domain: process.env.COOKIE_DOMAIN
      });

      // Redirect to frontend
      res.redirect(`${process.env.FRONTEND_URL}/analyzing?token=${appToken}`);

    } catch (err) {
      logger.error('Callback error:', err);
      res.redirect(`${process.env.FRONTEND_URL}/login?error=auth_failed`);
    }
  };

  static getMe = async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.success({ user: req.user });
    } catch (err) {
      next(err);
    }
  };

  static logout = async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.clearCookie('accessToken', {
        domain: process.env.COOKIE_DOMAIN,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      });
      res.success(null, 'Logged out successfully');
    } catch (err) {
      next(err);
    }
  };
}
