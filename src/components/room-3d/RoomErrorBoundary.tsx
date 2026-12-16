'use client';

import { Component, type ErrorInfo, type ReactNode } from 'react';
import { PastelRoomFallback } from '@/components/room-3d/PastelRoomFallback';

interface RoomErrorBoundaryProps {
  children: ReactNode;
}

interface RoomErrorBoundaryState {
  hasError: boolean;
}

export class RoomErrorBoundary extends Component<RoomErrorBoundaryProps, RoomErrorBoundaryState> {
  constructor(props: RoomErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): RoomErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _errorInfo: ErrorInfo) {
    // Hạ cấp an toàn về minh họa phòng Pastel tĩnh
  }

  render() {
    if (this.state.hasError) {
      return <PastelRoomFallback />;
    }

    return this.props.children;
  }
}
