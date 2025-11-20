import React from 'react';
import { Navigate } from 'react-router-dom';

// interface Props {
//   children: React.ReactNode;
//   condition: boolean;
//   redirectTo: string;
// }

const ProtectedRoute = ({ children, condition, redirectTo }) => {
  return condition ? <>{children}</> : <Navigate to={redirectTo} replace />;
};

export default ProtectedRoute;
