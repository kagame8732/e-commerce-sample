import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../store/store";
import { validateToken } from "../store/slices/authSlice";

interface AuthProviderProps {
  children: React.ReactNode;
}

const AuthProvider = ({ children }: AuthProviderProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const { token, isAuthenticated } = useSelector(
    (state: RootState) => state.auth
  );

  useEffect(() => {
    // Only validate token if we have one but user is not authenticated
    if (token && !isAuthenticated) {
      dispatch(validateToken());
    }
  }, [dispatch, token, isAuthenticated]);

  return <>{children}</>;
};

export default AuthProvider;
