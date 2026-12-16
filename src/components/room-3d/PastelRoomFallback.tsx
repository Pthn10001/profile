export function PastelRoomFallback() {
  return (
    <div
      data-testid="pastel-room-fallback"
      className="flex h-[340px] w-full items-center justify-center sm:h-[430px]"
    >
      <svg
        viewBox="0 0 360 320"
        className="h-full max-h-[380px] w-auto drop-shadow-[0_14px_24px_rgba(214,123,156,0.22)]"
        aria-hidden="true"
      >
        <polygon points="180,34 316,112 180,190 44,112" fill="#FFF1F6" stroke="#E5A8C2" strokeWidth="2" />
        <polygon points="44,112 180,190 180,292 44,214" fill="#F7C2D8" stroke="#E5A8C2" strokeWidth="2" />
        <polygon points="316,112 180,190 180,292 316,214" fill="#EDAEC7" stroke="#E5A8C2" strokeWidth="2" />
        <polygon points="104,132 184,178 148,198 68,152" fill="#FFFFFF" stroke="#E5A8C2" strokeWidth="1.5" />
        <rect x="116" y="96" width="52" height="36" rx="5" fill="#8EBAD9" stroke="#FFFFFF" strokeWidth="3" />
        <polygon points="222,102 272,130 272,208 222,180" fill="#EBAFD0" stroke="#D67B9C" strokeWidth="1.5" />
        <circle cx="176" cy="212" r="24" fill="#FFFFFF" stroke="#E5A8C2" strokeWidth="1.5" />
        <ellipse cx="168" cy="182" rx="6" ry="16" fill="#FFFFFF" stroke="#E5A8C2" strokeWidth="1.5" />
        <ellipse cx="184" cy="182" rx="6" ry="16" fill="#FFFFFF" stroke="#E5A8C2" strokeWidth="1.5" />
        <circle cx="170" cy="208" r="2.5" fill="#5D2A42" />
        <circle cx="182" cy="208" r="2.5" fill="#5D2A42" />
        <circle cx="242" cy="236" r="20" fill="#FBF0D9" stroke="#E6CBA8" strokeWidth="1.5" />
        <circle cx="236" cy="232" r="2.5" fill="#5D2A42" />
        <circle cx="248" cy="232" r="2.5" fill="#5D2A42" />
      </svg>
    </div>
  );
}
