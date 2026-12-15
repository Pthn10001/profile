'use client';

import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Hero3DFallback } from '@/components/three/Hero3DFallback';

interface Hero3DErrorBoundaryProps {
  children: ReactNode;
}

interface Hero3DErrorBoundaryState {
  hasError: boolean;
}

export class Hero3DErrorBoundary extends Component<
  Hero3DErrorBoundaryProps,
  Hero3DErrorBoundaryState
> {
  constructor(props: Hero3DErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): Hero3DErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _errorInfo: ErrorInfo) {
    // Hạ cấp im lặng về nền tĩnh để không ảnh hưởng trải nghiệm HeroSection
  }

  render() {
    if (this.state.hasError) {
      return <Hero3DFallback />;
    }

    return this.props.children;
  }
}
