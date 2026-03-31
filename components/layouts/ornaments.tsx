"use client";

import { cn } from "@/lib/utils";

type OrnamentProps = React.SVGProps<SVGSVGElement>;

export function ConnectorTrace({ className, ...props }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 1123 311"
      fill="none"
      aria-hidden="true"
      className={cn("text-[#4285F4]", className)}
      {...props}
    >
      <path
        d="M39.2001 309.59C39.2001 288.64 56.0701 259.88 76.9601 259.5"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeMiterlimit="10"
        strokeLinecap="round"
      />
      <path
        d="M39.2 309.59C39.2 288.63 22.31 259.84 1.40001 259.5"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeMiterlimit="10"
        strokeLinecap="round"
      />
      <path
        d="M1049.4 1.50009L1101.4 1.50009C1112.45 1.50009 1121.4 10.4544 1121.4 21.5001L1121.4 190.5C1121.4 201.546 1112.45 210.5 1101.4 210.5L59.4001 210.5C48.3544 210.5 39.4001 219.454 39.4001 230.5L39.4001 299.5"
        stroke="currentColor"
        strokeWidth="3"
      />
    </svg>
  );
}

export function CodeBadge({ className, ...props }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 91 91"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M45.122 88.7439C69.2137 88.7439 88.7439 69.2137 88.7439 45.122C88.7439 21.0302 69.2137 1.5 45.122 1.5C21.0302 1.5 1.5 21.0302 1.5 45.122C1.5 69.2137 21.0302 88.7439 45.122 88.7439Z"
        fill="#34A853"
        stroke="#1E1E1E"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M37.0182 64.2477C36.5429 63.9475 17.5 46.0218 17.5 46.0218L37.0182 27.5"
        stroke="#1E1E1E"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M53.7859 27.5C54.2612 27.8002 73.3041 45.7259 73.3041 45.7259L53.7859 64.2477"
        stroke="#1E1E1E"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparkBadge({ className, ...props }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 84 94"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M81.6315 69.6601V24.2188L41.5657 1.5L1.5 24.2188V69.6601L41.5657 92.3789L81.6315 69.6601Z"
        fill="#4285F4"
        stroke="#1E1E1E"
        strokeWidth="3"
        strokeMiterlimit="10"
        strokeLinejoin="round"
      />
      <path
        d="M36.3086 33.1544L39.3603 27.4945C40.1069 26.1067 42.1247 26.0804 42.9097 27.4493L46.1145 33.0266C48.519 37.2085 52.0952 40.6271 56.4142 42.876L62.1768 45.8733C63.5896 46.6067 63.6164 48.5886 62.2227 49.3596L56.5444 52.5073C52.2867 54.8691 48.8062 58.3816 46.5165 62.6238L43.4649 68.2837C42.7182 69.6715 40.7004 69.6978 39.9155 68.3289L36.7107 62.7517C34.3061 58.5697 30.7299 55.1511 26.4109 52.9022L20.6484 49.9049C19.2355 49.1715 19.2087 47.1896 20.6024 46.4186L26.2807 43.2709C30.5385 40.9091 34.0189 37.3966 36.3086 33.1544Z"
        fill="white"
        stroke="#1E1E1E"
        strokeWidth="3"
        strokeMiterlimit="10"
      />
    </svg>
  );
}

export function LoopBadge({ className, ...props }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 91 91"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M45.122 88.7439C69.2137 88.7439 88.7439 69.2137 88.7439 45.122C88.7439 21.0302 69.2137 1.5 45.122 1.5C21.0302 1.5 1.5 21.0302 1.5 45.122C1.5 69.2137 21.0302 88.7439 45.122 88.7439Z"
        fill="#EA4335"
        stroke="#1E1E1E"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40.7323 63.4979C40.257 63.1978 21.2141 45.2721 21.2141 45.2721L40.7323 26.7502"
        stroke="#1E1E1E"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M51.125 45.1218C58.4579 45.1218 64.4067 49.9784 64.4067 55.9731C64.4067 61.9678 58.462 66.8244 51.125 66.8244"
        stroke="#1E1E1E"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M51.125 23.4194C58.4579 23.4194 64.4067 28.276 64.4067 34.2707C64.4067 40.2654 58.462 45.122 51.125 45.122"
        stroke="#1E1E1E"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StarburstMark({ className, ...props }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      aria-hidden="true"
      className={cn("text-[#111111]", className)}
      {...props}
    >
      <path d="M80 14V146" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M14 80H146" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M31 31L129 129" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M129 31L31 129" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function GlobeMark({ className, ...props }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={cn("text-[#111111]", className)}
      {...props}
    >
      <circle cx="90" cy="90" r="68" stroke="currentColor" strokeWidth="3" />
      <path d="M22 90H158" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M32 58H148" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M32 122H148" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M90 22C107 38 118 62 118 90C118 118 107 142 90 158"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M90 22C73 38 62 62 62 90C62 118 73 142 90 158"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HookArrow({ className, ...props }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 260 110"
      fill="none"
      aria-hidden="true"
      className={cn("text-[#111111]", className)}
      {...props}
    >
      <path
        d="M252 56H110C82 56 62 36 62 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M252 56H110C82 56 62 76 62 102"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
