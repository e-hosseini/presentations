import { Navigate, useParams } from 'react-router-dom';
import { getPresentation } from '../presentations';

export function PresentationPage() {
  const { slug } = useParams<{ slug: string }>();
  const presentation = slug ? getPresentation(slug) : undefined;

  if (!presentation) {
    return <Navigate to="/" replace />;
  }

  const { Component } = presentation;
  return <Component />;
}
