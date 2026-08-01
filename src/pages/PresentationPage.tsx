import { Navigate, useParams } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';
import { getPresentation } from '../presentations';

export function PresentationPage() {
  const { slug } = useParams<{ slug: string }>();
  const presentation = slug ? getPresentation(slug) : undefined;

  usePageTitle(presentation?.title);

  if (!presentation) {
    return <Navigate to="/" replace />;
  }

  const { Component } = presentation;
  return <Component />;
}
