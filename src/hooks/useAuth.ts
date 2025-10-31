import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setUser } from '../store/authSlice';
import { setProfile } from '../store/profileSlice';
import { authApi } from '../api/auth';
import { LoginCredentials, SignupCredentials, Role,
  EmployeeProfile, } from '../types/auth';

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);



  const signIn = async (email: string, password: string, role?: Role | null) => {
    setLoading(true);
    setError(null);

    try {  
      const credentials: LoginCredentials = { email, password, role: role ?? undefined,};
      const response = await authApi.login(credentials);
      
      if (response.user) {
        dispatch(setUser(response.user));
        
        // Get profile data
        const profileResponse = await authApi.getProfile(response.user.customer_id);
        dispatch(setProfile(profileResponse));
        
        // Navigate based on profile completion
        if (profileResponse.isProfileComplete) {
          navigate('/house-configuration');
        } else {
          navigate('/profile-setup');
        }
        
        return true;
      }
      return false;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to sign in');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email: string, password: string, fullName: string,role?: Role | null,
    profile?: EmployeeProfile) => {
    setLoading(true);
    setError(null);

    try {
      const credentials: SignupCredentials = { email, password, fullName ,role: role ?? undefined,
        profile: role === 'employee' ? profile : undefined,
       }; // only send when employee };
      const response = await authApi.signup(credentials);
      
      if (response.user) {
        dispatch(setUser(response.user));
        navigate('/profile-setup');
        return true;
      }
      return false;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to sign up');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    setError(null);

    try {
      await authApi.logout();
      dispatch(setUser(null));
      navigate('/');
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to logout');
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    signIn,
    signUp,
    logout,
    error,
    loading
  };
};