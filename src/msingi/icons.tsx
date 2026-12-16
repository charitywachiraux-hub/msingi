/**
 * Msingi icons: Charity Wachira's own icon set, drawn in Figma on a 20px grid.
 * For anything not here, use Untitled UI Icons (@untitledui/icons).
 *
 * Every icon follows the text colour (currentColor) and is 20px by default.
 * Icons are hidden from screen readers unless you give them a title, because
 * the words next to them usually say the same thing.
 *
 * Plain React, no framework imports. Generated from the Figma file; to change
 * an icon, change it in Figma and export again.
 */

import type { ReactNode, SVGProps } from "react";

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** Width and height in px. Default 20, the grid the icons are drawn on. */
  size?: number;
  /** Give the icon a name for screen readers when it stands alone, like a lone delete button without a label. */
  title?: string;
}

function Icon({ size = 20, title, children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      focusable="false"
      {...props}
    >
      {title && <title>{title}</title>}
      {children}
    </svg>
  );
}

// Each icon was drawn inside a larger Figma frame. The transform moves it back
// onto its own 20px grid.
const S = 1.539795;

export function UploadCloudIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-655.282 -324.069)`}>
        <path d="M663.942 333.28L661.777 331.111L659.612 333.28" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M661.776 331.111V335.993" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M666.317 334.577C666.844 334.288 667.261 333.832 667.502 333.28C667.742 332.727 667.792 332.11 667.644 331.527C667.495 330.943 667.157 330.425 666.683 330.055C666.208 329.685 665.624 329.484 665.023 329.483H664.341C664.177 328.848 663.872 328.259 663.448 327.759C663.024 327.259 662.493 326.862 661.894 326.598C661.295 326.334 660.644 326.209 659.99 326.233C659.336 326.257 658.696 326.43 658.118 326.737C657.54 327.045 657.039 327.48 656.653 328.01C656.267 328.54 656.006 329.15 655.889 329.795C655.773 330.441 655.803 331.104 655.979 331.736C656.155 332.368 656.472 332.952 656.905 333.443" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M663.942 333.28L661.777 331.111L659.612 333.28" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function BinIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-103.910 -261.723)`}>
        <path d="M107.66 266.47L107.676 271.499C107.677 271.682 107.825 271.83 108.008 271.829L113.383 271.812C113.566 271.812 113.713 271.663 113.713 271.48L113.697 266.451L107.66 266.47ZM106.685 266.254C106.684 265.837 107.021 265.498 107.438 265.497L113.913 265.477C114.33 265.475 114.669 265.812 114.671 266.229L114.687 271.477C114.689 272.198 114.107 272.784 113.386 272.787L108.011 272.803C107.29 272.806 106.704 272.223 106.702 271.502L106.685 266.254Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
        <path d="M109.853 264.655C109.713 264.656 109.6 264.769 109.6 264.909L109.601 265.227C109.602 265.367 109.715 265.48 109.855 265.479L111.663 265.473C111.803 265.473 111.916 265.359 111.915 265.219L111.914 264.902C111.914 264.762 111.8 264.649 111.66 264.649L109.853 264.655ZM108.626 264.912C108.624 264.234 109.172 263.683 109.85 263.681L111.657 263.675C112.335 263.673 112.886 264.221 112.888 264.899L112.889 265.216C112.892 265.894 112.344 266.445 111.666 266.448L109.858 266.453C109.18 266.455 108.629 265.908 108.627 265.23L108.626 264.912Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
        <path d="M110.748 267.356C111.017 267.355 111.236 267.572 111.237 267.841L111.247 270.473C111.248 270.742 111.031 270.961 110.762 270.962C110.493 270.963 110.274 270.746 110.273 270.477L110.263 267.845C110.262 267.576 110.479 267.357 110.748 267.356Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
        <path d="M109.455 267.356C109.724 267.355 109.943 267.572 109.944 267.841L109.954 270.473C109.955 270.742 109.738 270.961 109.469 270.962C109.2 270.963 108.981 270.746 108.98 270.477L108.97 267.845C108.969 267.576 109.186 267.357 109.455 267.356Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
        <path d="M112.031 267.326C112.3 267.325 112.519 267.542 112.52 267.811L112.53 270.448C112.531 270.717 112.314 270.936 112.045 270.937C111.776 270.938 111.557 270.721 111.556 270.452L111.546 267.815C111.545 267.546 111.762 267.327 112.031 267.326Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
        <path d="M115.424 265.948C115.425 266.217 115.208 266.436 114.939 266.436L106.347 266.462C106.078 266.462 105.859 266.245 105.858 265.976C105.857 265.707 106.075 265.488 106.344 265.487L114.936 265.462C115.205 265.461 115.424 265.679 115.424 265.948Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
      </g>
    </Icon>
  );
}

export function EditIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-129.887 -261.723)`}>
        <path d="M135.369 263.905H132.92C132.321 263.905 131.836 264.391 131.836 264.99V272.049C131.836 272.336 131.95 272.611 132.154 272.814C132.357 273.016 132.633 273.129 132.92 273.127H139.973C140.26 273.129 140.536 273.016 140.74 272.814C140.943 272.611 141.058 272.336 141.058 272.049V269.321" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M134.589 270.341L134.55 268.101L139.2 263.022L141.305 265.087L136.72 270.341H134.589Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function BalanceIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-132.485 -293.546)`}>
        <path d="M143.63 300.04C143.63 302.655 141.51 304.774 138.895 304.774C136.28 304.774 134.161 302.655 134.161 300.04C134.161 297.425 136.28 295.306 138.895 295.306C141.51 295.306 143.63 297.425 143.63 300.04Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M137.765 301.839C138.227 302.401 139.049 302.504 139.636 302.073C139.856 301.922 140 301.681 140.029 301.415C140.057 301.149 139.968 300.884 139.785 300.689C139.363 300.235 138.33 299.819 137.928 299.332C137.67 298.931 137.748 298.402 138.109 298.092C138.36 297.86 138.695 297.741 139.036 297.762C139.376 297.783 139.694 297.942 139.915 298.202" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M139.252 297.825C139.611 297.825 139.902 297.535 139.902 297.176C139.902 296.817 139.611 296.526 139.252 296.526C138.894 296.526 138.603 296.817 138.603 297.176C138.603 297.535 138.894 297.825 139.252 297.825Z" fill="currentColor" />
        <path d="M139.168 303.553C139.527 303.553 139.817 303.263 139.817 302.904C139.817 302.545 139.527 302.254 139.168 302.254C138.809 302.254 138.519 302.545 138.519 302.904C138.519 303.263 138.809 303.553 139.168 303.553Z" fill="currentColor" />
      </g>
    </Icon>
  );
}

export function ChartIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-106.508 -293.546)`}>
        <path d="M108.372 300.079L110.404 300.124L112.106 297.351L114.554 302.729L116.288 300.124H118.12" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function ComplianceIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-340.305 -294.844)`}>
        <path d="M348.861 296.712C349.123 296.829 349.241 297.136 349.124 297.398C349.007 297.66 348.7 297.778 348.438 297.661C346.809 296.936 344.897 297.368 343.739 298.723C342.58 300.078 342.451 302.034 343.422 303.53C344.392 305.026 346.231 305.705 347.941 305.2C349.599 304.71 350.753 303.218 350.823 301.503L350.826 301.342V300.919C350.826 300.632 351.059 300.399 351.345 300.399C351.61 300.399 351.829 300.597 351.861 300.854L351.865 300.919V301.342C351.864 303.585 350.387 305.56 348.236 306.196C346.084 306.832 343.771 305.978 342.55 304.096C341.329 302.214 341.491 299.753 342.949 298.048C344.406 296.343 346.812 295.799 348.861 296.712ZM352.376 297.089C352.553 297.281 352.559 297.57 352.4 297.767L352.348 297.824L346.735 303.019C346.556 303.185 346.289 303.202 346.092 303.069L346.029 303.019L344.498 301.602C344.288 301.407 344.275 301.079 344.47 300.868C344.647 300.677 344.935 300.649 345.144 300.792L345.204 300.84L346.381 301.929L351.642 297.061C351.853 296.866 352.181 296.879 352.376 297.089Z" fill="currentColor" />
      </g>
    </Icon>
  );
}

export function ActivityIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-158.463 -293.546)`}>
        <path d="M159.969 300.689L164.035 304.586C164.516 305.065 165.294 305.065 165.775 304.586L169.367 300.884C169.798 300.437 169.798 299.728 169.367 299.28L165.529 295.254L159.762 295.111L159.969 300.689Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M162.853 298.819C163.212 298.819 163.502 298.528 163.502 298.17C163.502 297.811 163.212 297.52 162.853 297.52C162.494 297.52 162.203 297.811 162.203 298.17C162.203 298.528 162.494 298.819 162.853 298.819Z" fill="currentColor" />
      </g>
    </Icon>
  );
}

export function GroupIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-366.282 -294.844)`}>
        <path d="M377.511 301.339C377.511 303.954 375.392 306.073 372.777 306.073C370.162 306.073 368.042 303.954 368.042 301.339C368.042 298.724 370.162 296.604 372.777 296.604C375.392 296.604 377.511 298.724 377.511 301.339Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M375.199 301.339C375.199 302.677 374.115 303.761 372.777 303.761C371.439 303.761 370.355 302.677 370.355 301.339C370.355 300.001 371.439 298.916 372.777 298.916C374.115 298.916 375.199 300.001 375.199 301.339Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function CardIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-184.440 -293.546)`}>
        <path d="M186.557 296.793H195.312C195.764 296.793 196.13 297.159 196.13 297.611V302.469C196.13 302.921 195.764 303.287 195.312 303.287H186.557C186.105 303.287 185.739 302.921 185.739 302.469V297.611C185.739 297.159 186.105 296.793 186.557 296.793Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M185.739 299.715H196.13" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function HomeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-392.260 -294.844)`}>
        <path d="M398.754 296.468L394.013 299.715V305.32C394.027 305.813 394.429 306.206 394.923 306.21H397.209V301.618H400.105V306.21H402.567C402.814 306.21 403.051 306.111 403.226 305.935C403.4 305.76 403.497 305.522 403.495 305.274V299.689L398.754 296.468Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function OrgIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-210.418 -293.546)`}>
        <path d="M221.646 300.04C221.646 302.655 219.527 304.774 216.912 304.774C214.297 304.774 212.178 302.655 212.178 300.04C212.178 297.425 214.297 295.306 216.912 295.306C219.527 295.306 221.646 297.425 221.646 300.04Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function LimitsIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-418.237 -294.844)`}>
        <path d="M429.466 301.339C429.466 303.954 427.347 306.073 424.732 306.073C422.117 306.073 419.997 303.954 419.997 301.339C419.997 298.724 422.117 296.604 424.732 296.604C427.347 296.604 429.466 298.724 429.466 301.339Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M427.589 298.481L421.874 304.196" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function PartnersIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-236.395 -293.546)`}>
        <path d="M243.338 298.04C243.338 298.743 242.768 299.313 242.065 299.313C241.362 299.313 240.792 298.743 240.792 298.04C240.792 297.337 241.362 296.767 242.065 296.767C242.768 296.767 243.338 297.337 243.338 298.04Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M239.428 303.183V302.138C239.483 301.475 240.064 300.981 240.727 301.033H243.402C244.064 300.985 244.643 301.476 244.701 302.138V303.183" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M244.338 296.897C244.856 296.785 245.391 296.999 245.688 297.439C245.985 297.878 245.985 298.454 245.688 298.894C245.391 299.333 244.856 299.548 244.338 299.436" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M245.831 301.163C246.439 301.182 246.935 301.655 246.981 302.261V303.287" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function ProductIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-444.215 -294.844)`}>
        <path d="M451.002 306.32L447.56 304.326C447.251 304.148 447.06 303.819 447.06 303.463V298.832L450.969 301.118L451.002 306.32Z" strokeWidth="0.974156" strokeLinejoin="round" stroke="currentColor" />
        <path d="M451.106 306.314L454.424 304.112C454.756 303.893 454.957 303.522 454.957 303.125L454.989 298.579L451.138 301.105L451.106 306.314Z" strokeWidth="0.974156" strokeLinejoin="round" stroke="currentColor" />
        <path d="M447.027 298.832L450.463 296.747C450.865 296.515 451.36 296.515 451.762 296.747L455.009 298.579L450.969 301.118L447.027 298.832Z" strokeWidth="0.974156" strokeLinejoin="round" stroke="currentColor" />
        <path d="M449.014 297.351L453.223 299.969" strokeWidth="0.974156" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function GoamlLaunderingIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-262.373 -293.546)`}>
        <path d="M268.867 304.131H265.113C264.721 304.132 264.359 303.924 264.162 303.585C263.965 303.246 263.964 302.828 264.158 302.488L266.035 299.241L267.912 295.994C268.11 295.654 268.474 295.444 268.867 295.444C269.26 295.444 269.624 295.654 269.822 295.994L271.698 299.241L273.575 302.488C273.77 302.828 273.769 303.246 273.572 303.585C273.375 303.924 273.013 304.132 272.621 304.131H268.867Z" strokeWidth="0.974156" strokeLinejoin="round" stroke="currentColor" />
        <path d="M268.867 302.891C269.226 302.891 269.516 302.6 269.516 302.242C269.516 301.883 269.226 301.592 268.867 301.592C268.508 301.592 268.217 301.883 268.217 302.242C268.217 302.6 268.508 302.891 268.867 302.891Z" fill="currentColor" />
        <path d="M268.821 298.364V300.813" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function ProfileIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-470.192 -294.844)`}>
        <g>
        <path d="M477.96 299.404C477.96 300.107 477.39 300.676 476.687 300.676C475.984 300.676 475.414 300.107 475.414 299.404C475.414 298.701 475.984 298.131 476.687 298.131C477.39 298.131 477.96 298.701 477.96 299.404Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M474.05 304.547V303.495C474.105 302.832 474.686 302.339 475.349 302.391H478.025C478.688 302.339 479.268 302.832 479.324 303.495V304.547" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        </g>
      </g>
    </Icon>
  );
}

export function Compliance2Icon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-288.350 -293.546)`}>
        <path d="M296.436 295.429H291.084C290.485 295.429 290 295.914 290 296.513V303.566C290 304.165 290.485 304.651 291.084 304.651H298.137C298.736 304.651 299.222 304.165 299.222 303.566V300.04" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M292.831 299.631L294.357 301.157L299.222 296.676" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function OnboardingIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-496.170 -294.844)`}>
        <path d="M502.965 297.147H505.174C505.713 297.153 506.148 297.593 506.148 298.133V304.545C506.148 305.089 505.706 305.531 505.162 305.531H502.8" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M498.927 301.486H503.396" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M501.614 299.225L503.721 301.516L501.33 303.753" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function RatesIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-314.328 -293.546)`}>
        <path d="M319.413 302.031C319.875 302.593 320.696 302.696 321.283 302.265C321.503 302.113 321.646 301.874 321.676 301.608C321.706 301.343 321.62 301.078 321.439 300.881C321.017 300.44 319.958 300.024 319.581 299.537C319.316 299.133 319.394 298.595 319.763 298.284C320.014 298.052 320.349 297.933 320.69 297.954C321.03 297.975 321.348 298.134 321.569 298.394" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M325.05 301.706C324.415 303.65 322.601 304.966 320.556 304.966C318.51 304.966 316.697 303.65 316.062 301.706" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M316.107 298.615C316.764 296.803 318.453 295.57 320.379 295.497C322.305 295.425 324.083 296.526 324.874 298.283" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M315.626 296.27V298.913H317.848" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M323.569 300.875H325.894V303.096" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function SendIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-522.147 -294.844)`}>
        <path d="M524.875 298.17H532.415C532.946 298.17 533.376 298.6 533.376 299.131V303.54C533.376 304.071 532.946 304.502 532.415 304.502H524.875C524.344 304.502 523.914 304.071 523.914 303.54V299.131C523.914 298.6 524.344 298.17 524.875 298.17Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M524.362 299.313L528.609 301.709L532.857 299.313" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function JournalIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-548.125 -294.844)`}>
        <path d="M552.561 296.968H557.652C557.832 296.968 557.977 297.114 557.977 297.293V305.885C557.977 306.064 557.832 306.21 557.652 306.21H552.561C551.843 306.21 551.262 305.628 551.262 304.911V298.267C551.262 297.55 551.843 296.968 552.561 296.968Z" strokeWidth="0.974156" stroke="currentColor" />
        <path d="M552.717 306.073H557.496C557.586 306.07 557.671 306.031 557.731 305.965C557.792 305.899 557.825 305.812 557.821 305.723V303.528H552.47C552.179 303.539 551.904 303.666 551.707 303.881C551.509 304.095 551.405 304.379 551.418 304.671C551.404 305.029 551.533 305.378 551.776 305.641C552.02 305.904 552.358 306.06 552.717 306.073Z" strokeWidth="0.974156" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function ReportsIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-575.401 -292.896)`}>
        <path d="M584.623 297.773V304.346" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M579.168 300.111V304.346" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M581.896 294.266V304.346" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function ArrowBackIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-779.974 -294.195)`}>
        <path d="M782.857 300.722H790.521" strokeWidth="1.29887" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M786.118 296.793L782.416 300.722L786.118 304.586" strokeWidth="1.29887" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function ExternalLinkIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-524.096 -324.069)`}>
        <path d="M533.837 331.105V334.352C533.837 334.639 533.723 334.914 533.52 335.117C533.317 335.32 533.042 335.434 532.755 335.434H526.802C526.515 335.434 526.239 335.32 526.036 335.117C525.833 334.914 525.719 334.639 525.719 334.352V328.399C525.719 328.112 525.833 327.836 526.036 327.633C526.239 327.43 526.515 327.316 526.802 327.316H530.049" strokeWidth="1.29887" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M532.214 325.693H535.461V328.94" strokeWidth="1.29887" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M529.508 331.646L535.461 325.693" strokeWidth="1.29887" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function PercentIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-552.021 -324.069)`}>
        <path d="M562.304 326.775L554.728 334.352" strokeWidth="1.29887" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M556.892 327.587C556.892 328.334 556.287 328.94 555.539 328.94C554.792 328.94 554.186 328.334 554.186 327.587C554.186 326.84 554.792 326.234 555.539 326.234C556.287 326.234 556.892 326.84 556.892 327.587Z" strokeWidth="1.29887" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M562.846 333.54C562.846 334.287 562.24 334.893 561.493 334.893C560.745 334.893 560.14 334.287 560.14 333.54C560.14 332.793 560.745 332.187 561.493 332.187C562.24 332.187 562.846 332.793 562.846 333.54Z" strokeWidth="1.29887" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function ReturnIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-577.349 -324.069)`}>
        <path d="M586.55 324.61L588.715 326.775L586.55 328.94" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M578.973 330.022V328.94C578.973 328.366 579.201 327.815 579.607 327.409C580.013 327.003 580.564 326.775 581.138 326.775H588.715" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M581.138 336.517L578.973 334.352L581.138 332.187" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M588.715 331.105V332.187C588.715 332.761 588.487 333.312 588.081 333.718C587.675 334.124 587.124 334.352 586.55 334.352H578.973" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-629.304 -324.069)`}>
        <path d="M641.211 330.564C641.211 333.553 638.788 335.976 635.799 335.976C632.81 335.976 630.387 333.553 630.387 330.564C630.387 327.575 632.81 325.152 635.799 325.152C638.788 325.152 641.211 327.575 641.211 330.564Z" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M635.799 327.316V330.564L637.964 331.646" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function XCircleIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-602.678 -324.069)`}>
        <path d="M614.584 330.564C614.584 333.553 612.161 335.976 609.172 335.976C606.183 335.976 603.76 333.553 603.76 330.564C603.76 327.575 606.183 325.152 609.172 325.152C612.161 325.152 614.584 327.575 614.584 330.564Z" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M610.796 328.94L607.548 332.187" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M607.548 328.94L610.796 332.187" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function ErrorIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-283.804 -322.770)`}>
        <path d="M290.558 332.912C292.65 332.912 294.346 331.216 294.346 329.124C294.346 327.033 292.65 325.337 290.558 325.337C288.466 325.337 286.771 327.033 286.771 329.124C286.771 331.216 288.466 332.912 290.558 332.912Z" fill="currentColor" />
        <path d="M290.558 331.546C290.917 331.546 291.208 331.255 291.208 330.896C291.208 330.537 290.917 330.247 290.558 330.247C290.199 330.247 289.909 330.537 289.909 330.896C289.909 331.255 290.199 331.546 290.558 331.546Z" fill="white" />
        <path d="M290.558 327.415V329.374" strokeWidth="0.974156" strokeLinecap="round" stroke="white" />
      </g>
    </Icon>
  );
}

export function ZoneIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-679.311 -292.896)`}>
        <path d="M690.579 299.39C690.579 302.005 688.459 304.125 685.845 304.125C683.23 304.125 681.11 302.005 681.11 299.39C681.11 296.776 683.23 294.656 685.845 294.656C688.459 294.656 690.579 296.776 690.579 299.39Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M685.435 294.747C685.435 294.747 681.909 299.715 685.585 304.066" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M686.104 304.04C686.104 304.04 689.702 299.124 686.091 294.714" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M681.292 299.391H690.319" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-158.463 -322.770)`}>
        <path d="M168.434 327.407C168.677 327.67 168.662 328.081 168.399 328.325L164.897 331.573L161.507 328.317C161.248 328.069 161.24 327.658 161.488 327.399C161.737 327.14 162.148 327.132 162.406 327.38L164.913 329.787L167.516 327.373C167.779 327.129 168.19 327.144 168.434 327.407Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
      </g>
    </Icon>
  );
}

export function ReversalsIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-601.379 -292.896)`}>
        <path d="M603.736 297.098C604.396 296.465 605.106 295.887 605.86 295.37C607.596 294.508 609.683 294.794 611.125 296.09C612.566 297.387 613.07 299.432 612.395 301.25C611.72 303.068 610.005 304.289 608.066 304.332C606.128 304.374 604.36 303.229 603.606 301.443" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M603.048 295.124V297.767H605.269" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function ArrowDownIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-805.951 -294.195)`}>
        <path d="M812.478 304.3V296.637" strokeWidth="1.29887" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M808.549 301.04L812.478 304.742L816.342 301.04" strokeWidth="1.29887" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function WarningIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-309.781 -322.770)`}>
        <path d="M316.276 333.269H312.147C311.713 333.27 311.312 333.082 311.095 332.776C310.878 332.469 310.879 332.09 311.097 331.784L313.161 328.861L315.226 325.939C315.443 325.633 315.843 325.444 316.276 325.444C316.709 325.444 317.109 325.633 317.326 325.939L319.391 328.861L321.455 331.784C321.673 332.09 321.674 332.469 321.457 332.776C321.24 333.082 320.838 333.27 320.405 333.269H316.276Z" fill="currentColor" />
        <path d="M316.276 332.211C316.659 332.211 316.969 331.92 316.969 331.562C316.969 331.203 316.659 330.912 316.276 330.912C315.893 330.912 315.583 331.203 315.583 331.562C315.583 331.92 315.893 332.211 316.276 332.211Z" fill="white" />
        <path d="M316.226 328.072V329.966" strokeWidth="0.974156" strokeLinecap="round" stroke="white" />
      </g>
    </Icon>
  );
}

export function Activity2Icon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-705.289 -292.896)`}>
        <path d="M716.517 299.39C716.517 302.005 714.398 304.125 711.783 304.125C709.168 304.125 707.049 302.005 707.049 299.39C707.049 296.776 709.168 294.656 711.783 294.656C714.398 294.656 716.517 296.776 716.517 299.39Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M709.841 301.384L710.939 298.377L713.725 297.397L712.77 300.326L709.841 301.384Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-184.440 -322.770)`}>
        <path d="M188.301 329.305L191.549 325.803C191.793 325.54 192.204 325.525 192.467 325.769C192.73 326.013 192.746 326.424 192.502 326.686L190.087 329.289L192.494 331.796C192.742 332.054 192.734 332.466 192.475 332.714C192.217 332.962 191.806 332.954 191.557 332.695L188.301 329.305Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
      </g>
    </Icon>
  );
}

export function SystemIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-627.356 -292.896)`}>
        <path d="M633.851 294.13C634.568 294.13 635.15 294.712 635.15 295.429V295.494C635.152 295.602 635.218 295.699 635.318 295.741C635.417 295.788 635.535 295.767 635.611 295.689C635.863 295.443 636.2 295.306 636.552 295.305C636.903 295.302 637.24 295.44 637.487 295.689C637.735 295.94 637.875 296.278 637.877 296.63C637.879 296.982 637.739 297.319 637.487 297.566C637.407 297.643 637.384 297.762 637.429 297.864C637.433 297.892 637.433 297.921 637.429 297.949C637.477 298.021 637.557 298.065 637.643 298.066H637.721C638.453 298.066 639.046 298.659 639.046 299.39C639.046 300.122 638.453 300.715 637.721 300.715H637.747C637.641 300.718 637.545 300.781 637.5 300.878C637.452 300.978 637.473 301.098 637.552 301.176C637.798 301.428 637.935 301.766 637.936 302.118C637.939 302.469 637.801 302.806 637.552 303.053C637.301 303.301 636.963 303.44 636.611 303.443C636.259 303.445 635.922 303.304 635.676 303.053C635.598 302.972 635.477 302.951 635.377 303.001C635.277 303.04 635.211 303.135 635.208 303.242V303.32C635.208 304.051 634.615 304.644 633.883 304.644C633.151 304.644 632.558 304.051 632.558 303.32C632.554 303.2 632.472 303.097 632.357 303.066C632.259 303.019 632.141 303.04 632.065 303.118C631.813 303.364 631.475 303.501 631.123 303.501C630.772 303.505 630.435 303.367 630.188 303.118C629.941 302.867 629.801 302.529 629.798 302.177C629.796 301.825 629.937 301.487 630.188 301.241C630.269 301.164 630.291 301.043 630.24 300.943C630.201 300.843 630.106 300.777 629.999 300.774H629.915C629.174 300.774 628.574 300.173 628.574 299.433C628.574 298.692 629.174 298.092 629.915 298.092H629.954C630.073 298.087 630.176 298.006 630.207 297.89C630.255 297.792 630.234 297.674 630.155 297.598C629.91 297.346 629.772 297.008 629.772 296.656C629.768 296.306 629.907 295.968 630.155 295.721C630.407 295.474 630.744 295.334 631.097 295.331C631.449 295.329 631.786 295.47 632.032 295.721C632.11 295.801 632.229 295.825 632.331 295.78L632.415 295.747C632.495 295.704 632.547 295.623 632.552 295.533V295.455C632.545 295.106 632.679 294.769 632.923 294.52C633.167 294.27 633.502 294.13 633.851 294.13ZM633.851 295.033C633.618 295.033 633.429 295.222 633.429 295.455V295.533C633.426 296.001 633.145 296.422 632.714 296.604H632.597C632.175 296.75 631.708 296.644 631.389 296.332C631.31 296.253 631.202 296.209 631.091 296.208C630.978 296.207 630.871 296.252 630.792 296.332C630.709 296.409 630.662 296.517 630.662 296.63C630.66 296.744 630.708 296.853 630.792 296.929C631.136 297.269 631.234 297.786 631.039 298.228C630.872 298.685 630.441 298.993 629.954 299.001H629.915C629.682 299.001 629.493 299.19 629.493 299.423C629.493 299.657 629.681 299.848 629.915 299.852H629.993C630.458 299.851 630.879 300.127 631.065 300.553C631.255 300.995 631.16 301.507 630.824 301.852C630.746 301.931 630.701 302.039 630.701 302.151C630.7 302.263 630.745 302.37 630.824 302.449C630.902 302.532 631.01 302.579 631.123 302.579C631.237 302.581 631.345 302.533 631.422 302.449C631.761 302.105 632.278 302.007 632.721 302.203C633.165 302.38 633.458 302.809 633.461 303.287V303.326C633.461 303.559 633.65 303.748 633.883 303.748C634.117 303.748 634.308 303.56 634.312 303.326V303.248C634.312 302.783 634.587 302.362 635.013 302.177C635.455 301.987 635.968 302.081 636.312 302.417C636.392 302.495 636.499 302.54 636.611 302.54C636.723 302.541 636.831 302.497 636.909 302.417C636.992 302.34 637.039 302.231 637.039 302.118C637.041 302.004 636.994 301.896 636.909 301.819C636.579 301.48 636.483 300.976 636.665 300.539C636.848 300.102 637.274 299.816 637.747 299.813H637.786C638.019 299.813 638.208 299.624 638.208 299.39C638.208 299.157 638.019 298.968 637.786 298.968H637.708C637.24 298.966 636.819 298.685 636.637 298.254C636.633 298.215 636.633 298.176 636.637 298.137C636.491 297.715 636.597 297.247 636.909 296.929C636.988 296.849 637.032 296.742 637.033 296.63C637.034 296.518 636.989 296.41 636.909 296.332C636.832 296.249 636.724 296.202 636.611 296.202C636.497 296.2 636.388 296.247 636.312 296.332C635.97 296.672 635.454 296.768 635.013 296.572C634.573 296.393 634.282 295.969 634.273 295.494V295.455C634.273 295.222 634.084 295.033 633.851 295.033Z" fill="currentColor" />
        <path d="M635.461 299.391C635.461 300.28 634.74 301.001 633.851 301.001C632.961 301.001 632.24 300.28 632.24 299.391C632.24 298.501 632.961 297.78 633.851 297.78C634.74 297.78 635.461 298.501 635.461 299.391Z" strokeWidth="0.889729" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function CancelIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-106.508 -322.770)`}>
        <path d="M109.541 324.86L109.605 324.916L112.969 328.28L116.335 324.916L116.398 324.86C116.662 324.654 117.044 324.673 117.286 324.916C117.549 325.179 117.549 325.605 117.286 325.868L113.921 329.232L117.286 332.596C117.549 332.859 117.549 333.285 117.286 333.548C117.044 333.791 116.662 333.81 116.398 333.605L116.335 333.549L112.97 330.184L109.605 333.549L109.541 333.605C109.277 333.81 108.895 333.791 108.653 333.548C108.39 333.285 108.39 332.859 108.653 332.596L112.018 329.232L108.653 325.868C108.39 325.605 108.39 325.179 108.653 324.916C108.895 324.673 109.277 324.654 109.541 324.86Z" fill="currentColor" />
      </g>
    </Icon>
  );
}

export function ArrowUpIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-731.266 -292.896)`}>
        <path d="M740.261 296.91H742.586V299.131" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M732.935 301.962L736.221 299.371L738.105 300.936L742.086 297.313" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-210.418 -322.770)`}>
        <path d="M215.055 332.741C214.792 332.497 214.776 332.086 215.02 331.823L217.435 329.22L215.028 326.714C214.779 326.455 214.788 326.044 215.046 325.796C215.305 325.547 215.716 325.556 215.965 325.814L219.221 329.205L215.972 332.707C215.728 332.97 215.318 332.985 215.055 332.741Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
        <path d="M215.055 332.741C214.792 332.497 214.776 332.086 215.02 331.823L217.435 329.22L215.028 326.714C214.779 326.455 214.788 326.044 215.046 325.796C215.305 325.547 215.716 325.556 215.965 325.814L219.221 329.205L215.972 332.707C215.728 332.97 215.318 332.985 215.055 332.741Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
      </g>
    </Icon>
  );
}

export function TransactionsIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-653.334 -292.896)`}>
        <path d="M664.569 298.371H655.087L657.873 296.026" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M655.087 300.858H664.569L661.783 303.203" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function SmallArrowDownIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-132.485 -322.770)`}>
        <path d="M138.817 331.414V326.55" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M137.031 329.875L138.817 331.862L140.506 329.875" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function ScaleIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-757.244 -292.896)`}>
        <path d="M763.621 293.454V296.991" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M764.368 297.916C764.368 298.427 764.016 298.84 763.582 298.84C763.148 298.84 762.796 298.427 762.796 297.916C762.796 297.405 763.148 296.991 763.582 296.991C764.016 296.991 764.368 297.405 764.368 297.916Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M762.796 297.71L759.932 297.503" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M767.109 298.298L764.621 298.084" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M759.744 297.61L757.841 302.263H762.017L759.744 297.61Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M767.31 298.298L765.407 302.951H769.583L767.31 298.298Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M761.972 302.126C762.014 303.017 761.635 303.862 760.985 304.323C760.335 304.783 759.523 304.783 758.873 304.323C758.224 303.862 757.844 303.017 757.887 302.126" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M769.537 302.951C769.476 304.226 768.58 305.222 767.495 305.222C766.41 305.222 765.514 304.226 765.453 302.951" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function ChevronUpIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-236.395 -322.770)`}>
        <path d="M239.413 331.122C239.169 330.859 239.184 330.448 239.447 330.204L242.949 326.956L246.34 330.212C246.598 330.46 246.607 330.871 246.358 331.13C246.11 331.389 245.699 331.397 245.44 331.149L242.934 328.742L240.331 331.156C240.068 331.4 239.657 331.385 239.413 331.122Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
      </g>
    </Icon>
  );
}

export function Edit2Icon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-262.373 -322.770)`}>
        <path d="M268.867 330.726L271.789 327.803H265.945L268.867 330.726Z" fill="currentColor" />
      </g>
    </Icon>
  );
}

export function ApproveIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-155.865 -261.723)`}>
        <path d="M167.152 268.218C167.152 270.865 165.006 273.01 162.359 273.01C159.712 273.01 157.566 270.865 157.566 268.218C157.566 265.571 159.712 263.425 162.359 263.425C163.178 263.423 163.984 263.633 164.697 264.035" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M160.658 267.867L162.184 269.393L167.048 264.912" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function FilterIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-181.842 -261.723)`}>
        <path d="M189.413 272.764L187.261 271.761V268.045L183.141 263.022H193.532L189.636 267.889L189.413 272.764Z" strokeWidth="0.974156" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function DocIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-207.820 -261.723)`}>
        <path d="M212.418 272.829H216.535C217.253 272.829 217.834 272.247 217.834 271.53V266.717L215.061 263.632H212.418C211.701 263.632 211.119 264.214 211.119 264.931V271.53C211.119 271.874 211.256 272.204 211.5 272.448C211.743 272.692 212.073 272.829 212.418 272.829Z" strokeWidth="0.974156" stroke="currentColor" />
        <path d="M215.061 263.977V267.172H217.828" strokeWidth="0.974156" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function RedInfoIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-233.797 -261.723)`}>
        <path d="M245.026 268.218C245.026 270.832 242.906 272.952 240.292 272.952C237.677 272.952 235.557 270.832 235.557 268.218C235.557 265.603 237.677 263.483 240.292 263.483C242.906 263.483 245.026 265.603 245.026 268.218Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M240.292 271.081C240.65 271.081 240.941 270.791 240.941 270.432C240.941 270.073 240.65 269.783 240.292 269.783C239.933 269.783 239.642 270.073 239.642 270.432C239.642 270.791 239.933 271.081 240.292 271.081Z" fill="currentColor" />
        <path d="M240.292 266.081V268.529" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function LogOutIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-259.775 -261.723)`}>
        <path d="M264.97 263.022H262.373C261.507 263.022 261.074 263.455 261.074 264.321C261.074 265.187 261.074 267.785 261.074 272.114C261.074 272.98 261.723 273.413 263.022 273.413C264.321 273.413 264.97 273.413 264.97 273.413" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
        <path d="M270.815 268.218H264.97" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
        <path d="M268.867 265.62L271.465 268.218L268.867 270.815" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function UploadIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-285.752 -261.723)`}>
        <path d="M287.051 269.516V272.114C287.051 272.98 287.484 273.413 288.35 273.413C289.216 273.413 291.814 273.413 296.143 273.413C297.009 273.413 297.442 272.764 297.442 271.465C297.442 270.166 297.442 269.516 297.442 269.516" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
        <path d="M292.247 263.671V269.516" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
        <path d="M289.649 265.62L292.247 263.022L294.844 265.62" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-311.730 -261.723)`}>
        <path d="M313.029 269.516V272.114C313.029 272.98 313.462 273.413 314.328 273.413C315.193 273.413 317.791 273.413 322.121 273.413C322.987 273.413 323.42 272.764 323.42 271.465C323.42 270.166 323.42 269.516 323.42 269.516" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
        <path d="M318.224 268.867V263.022" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
        <path d="M320.822 266.919L318.224 269.516L315.626 266.919" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function PaperclipIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-487.078 -322.770)`}>
        <path d="M498.681 328.75L493.708 333.724C493.098 334.333 492.272 334.676 491.41 334.676C490.548 334.676 489.722 334.333 489.113 333.724C488.503 333.115 488.161 332.288 488.161 331.427C488.161 330.565 488.503 329.739 489.113 329.129L494.086 324.156C494.493 323.75 495.044 323.521 495.618 323.521C496.192 323.521 496.743 323.75 497.15 324.156C497.556 324.562 497.784 325.113 497.784 325.687C497.784 326.262 497.556 326.813 497.15 327.219L492.171 332.193C491.967 332.396 491.692 332.51 491.405 332.51C491.118 332.51 490.842 332.396 490.639 332.193C490.436 331.989 490.322 331.714 490.322 331.427C490.322 331.139 490.436 330.864 490.639 330.661L495.234 326.072" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-335.759 -322.770)`}>
        <path d="M337.707 329.914L340.305 332.512L346.799 326.017" strokeWidth="1.49371" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function BellIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-361.087 -322.770)`}>
        <path d="M370.829 327.1C370.829 326.239 370.486 325.413 369.878 324.804C369.269 324.195 368.443 323.853 367.581 323.853C366.72 323.853 365.894 324.195 365.285 324.804C364.676 325.413 364.334 326.239 364.334 327.1C364.334 330.888 362.711 331.971 362.711 331.971H372.452C372.452 331.971 370.829 330.888 370.829 327.1Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M368.518 334.135C368.423 334.299 368.286 334.436 368.122 334.53C367.957 334.625 367.771 334.675 367.581 334.675C367.392 334.675 367.206 334.625 367.041 334.53C366.877 334.436 366.74 334.299 366.645 334.135" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function ChatIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-387.714 -322.770)`}>
        <path d="M399.079 330.888C399.079 331.175 398.965 331.451 398.762 331.654C398.559 331.857 398.284 331.971 397.997 331.971H391.502L389.338 334.135V325.476C389.338 325.189 389.452 324.914 389.655 324.711C389.858 324.508 390.133 324.394 390.42 324.394H397.997C398.284 324.394 398.559 324.508 398.762 324.711C398.965 324.914 399.079 325.189 399.079 325.476V330.888Z" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function ShareIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-413.691 -322.770)`}>
        <path d="M425.057 325.476C425.057 326.373 424.33 327.1 423.433 327.1C422.536 327.1 421.809 326.373 421.809 325.476C421.809 324.58 422.536 323.853 423.433 323.853C424.33 323.853 425.057 324.58 425.057 325.476Z" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M418.562 329.265C418.562 330.161 417.835 330.888 416.939 330.888C416.042 330.888 415.315 330.161 415.315 329.265C415.315 328.368 416.042 327.641 416.939 327.641C417.835 327.641 418.562 328.368 418.562 329.265Z" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M425.057 333.053C425.057 333.95 424.33 334.677 423.433 334.677C422.536 334.677 421.809 333.95 421.809 333.053C421.809 332.156 422.536 331.429 423.433 331.429C424.33 331.429 425.057 332.156 425.057 333.053Z" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M418.34 330.082L422.037 332.236" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M422.031 326.293L418.34 328.447" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-440.318 -322.770)`}>
        <path d="M446.272 327.641H451.142C451.74 327.641 452.225 328.126 452.225 328.723V333.594C452.225 334.192 451.74 334.677 451.142 334.677H446.272C445.674 334.677 445.189 334.192 445.189 333.594V328.723C445.189 328.126 445.674 327.641 446.272 327.641Z" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M443.024 330.888H442.483C442.196 330.888 441.921 330.774 441.718 330.571C441.515 330.368 441.401 330.093 441.401 329.806V324.935C441.401 324.648 441.515 324.373 441.718 324.17C441.921 323.967 442.196 323.853 442.483 323.853H447.354C447.641 323.853 447.916 323.967 448.119 324.17C448.322 324.373 448.436 324.648 448.436 324.935V325.476" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function Send2Icon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-463.049 -322.770)`}>
        <path d="M474.955 323.853L469.002 329.806" strokeWidth="1.29887" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M474.955 323.853L471.167 334.677L469.002 329.806L464.131 327.641L474.955 323.853Z" strokeWidth="1.29887" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function Chat2Icon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-681.909 -324.069)`}>
        <path d="M693.274 330.293C693.276 331.007 693.109 331.712 692.787 332.349C692.405 333.114 691.818 333.756 691.092 334.205C690.365 334.655 689.528 334.893 688.674 334.893C687.96 334.895 687.255 334.728 686.617 334.406L683.533 335.434L684.561 332.349C684.239 331.712 684.072 331.007 684.074 330.293C684.074 329.439 684.312 328.602 684.761 327.875C685.211 327.149 685.853 326.562 686.617 326.18C687.255 325.858 687.96 325.691 688.674 325.693H688.945C690.073 325.755 691.138 326.231 691.937 327.03C692.736 327.829 693.212 328.894 693.274 330.022V330.293Z" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function ArrowFrontIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-704.639 -324.069)`}>
        <path d="M707.345 330.564H714.922" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M711.134 326.775L714.922 330.564L711.134 334.352" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-728.668 -324.069)`}>
        <path d="M731.374 330.022H738.951C739.549 330.022 740.034 330.507 740.034 331.105V334.893C740.034 335.491 739.549 335.976 738.951 335.976H731.374C730.777 335.976 730.292 335.491 730.292 334.893V331.105C730.292 330.507 730.777 330.022 731.374 330.022Z" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M732.457 330.022V327.858C732.457 327.14 732.742 326.452 733.249 325.944C733.757 325.437 734.445 325.152 735.163 325.152C735.881 325.152 736.569 325.437 737.076 325.944C737.584 326.452 737.869 327.14 737.869 327.858V330.022" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function ViewIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-339.656 -264.321)`}>
        <path d="M350.593 270.748C349.764 272.681 347.822 273.894 345.722 273.793C343.83 273.585 342.209 272.344 341.515 270.572C342.232 268.839 343.848 267.644 345.716 267.467C347.876 267.405 349.836 268.724 350.593 270.748Z" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
        <path d="M347.347 270.627C347.347 271.34 346.77 271.917 346.057 271.917C345.344 271.917 344.766 271.34 344.766 270.627C344.766 269.914 345.344 269.336 346.057 269.336C346.77 269.336 347.347 269.914 347.347 270.627Z" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function NonViewIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-365.633 -264.321)`}>
        <path d="M374.713 273.508C373.824 274.128 372.749 274.42 371.669 274.337C369.794 274.122 368.189 272.894 367.492 271.14C367.965 270.071 368.77 269.182 369.788 268.607" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
        <path d="M371.693 268.047C373.848 267.986 375.804 269.299 376.564 271.317C376.369 271.759 376.108 272.17 375.791 272.534" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
        <path d="M373.191 271.846C372.95 272.173 372.568 272.365 372.162 272.364C371.627 272.367 371.146 272.038 370.955 271.538C370.764 271.038 370.903 270.472 371.304 270.117" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
        <path d="M367.797 266.391L376.034 274.629" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-391.611 -264.321)`}>
        <path d="M398.105 267.308V274.439" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
        <path d="M402.08 270.874H394.13" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function MinusIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-416.939 -264.321)`}>
        <path d="M427.408 270.874H419.458" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function Cancel2Icon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-442.267 -264.321)`}>
        <path d="M445.748 267.477L452.073 273.595" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
        <path d="M451.969 267.373L445.852 273.699" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function MoreIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-468.244 -264.321)`}>
        <path d="M475.063 269.516C475.601 269.516 476.037 269.953 476.037 270.491C476.037 271.029 475.601 271.465 475.063 271.465C474.525 271.465 474.089 271.029 474.089 270.491C474.089 269.953 474.525 269.516 475.063 269.516ZM478.96 269.516C479.498 269.516 479.934 269.953 479.934 270.491C479.934 271.029 479.498 271.465 478.96 271.465C478.422 271.465 477.986 271.029 477.986 270.491C477.986 269.953 478.422 269.516 478.96 269.516ZM471.167 269.516C471.705 269.516 472.141 269.953 472.141 270.491C472.141 271.029 471.705 271.465 471.167 271.465C470.629 271.465 470.192 271.029 470.192 270.491C470.192 269.953 470.629 269.516 471.167 269.516Z" fill="white" />
        <path d="M475.063 269.516C475.601 269.516 476.037 269.953 476.037 270.491C476.037 271.029 475.601 271.465 475.063 271.465C474.525 271.465 474.089 271.029 474.089 270.491C474.089 269.953 474.525 269.516 475.063 269.516ZM478.96 269.516C479.498 269.516 479.934 269.953 479.934 270.491C479.934 271.029 479.498 271.465 478.96 271.465C478.422 271.465 477.986 271.029 477.986 270.491C477.986 269.953 478.422 269.516 478.96 269.516ZM471.167 269.516C471.705 269.516 472.141 269.953 472.141 270.491C472.141 271.029 471.705 271.465 471.167 271.465C470.629 271.465 470.192 271.029 470.192 270.491C470.192 269.953 470.629 269.516 471.167 269.516Z" fill="currentColor" />
      </g>
    </Icon>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-494.222 -264.321)`}>
        <path d="M497.449 266.997H504.139C504.856 266.997 505.437 267.578 505.437 268.296V273.751C505.437 274.468 504.856 275.05 504.139 275.05H497.449C496.732 275.05 496.15 274.468 496.15 273.751V268.296C496.15 267.578 496.732 266.997 497.449 266.997Z" strokeWidth="0.974156" stroke="currentColor" />
        <path d="M496.222 269.549H505.21" strokeWidth="0.974156" stroke="currentColor" />
        <path d="M498.774 266.023V267.977" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
        <path d="M502.898 266.023V267.977" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function AsteriskIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-520.199 -264.321)`}>
        <path d="M527.897 264.98L527.126 270.889H525.828L525.057 264.98H527.897Z" fill="currentColor" />
        <path d="M522.303 274.749L525.611 269.952L526.745 270.62L524.797 276.206L522.303 274.749Z" fill="currentColor" />
        <path d="M528.218 275.936L525.862 270.537L526.953 269.776L530.599 274.285L528.218 275.936Z" fill="currentColor" />
        <path d="M520.97 268.422L526.477 269.238V270.63L520.97 271.455V268.422Z" fill="currentColor" />
        <path d="M532.088 271.029L526.538 270.63L526.442 269.247L531.88 267.995L532.088 271.029Z" fill="currentColor" />
      </g>
    </Icon>
  );
}

export function Office2Icon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-547.475 -263.022)`}>
        <path d="M559.165 275.361V264.442C559.165 263.664 558.51 263.022 557.715 263.022H550.225C549.43 263.022 548.774 263.664 548.774 264.442V275.361M554.295 275.361H553.015V274.387C553.015 273.939 553.396 273.563 553.857 273.563H554.086C554.544 273.563 554.928 273.935 554.928 274.387V275.361H554.295Z" strokeWidth="0.974156" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M551.714 266.919H552.329C552.52 266.919 552.671 266.768 552.671 266.577V265.961C552.671 265.771 552.52 265.62 552.329 265.62H551.714C551.523 265.62 551.372 265.771 551.372 265.961V266.577C551.372 266.768 551.523 266.919 551.714 266.919Z" strokeWidth="0.974156" strokeMiterlimit="10" stroke="currentColor" />
        <path d="M555.61 266.919H556.226C556.417 266.919 556.568 266.768 556.568 266.577V265.961C556.568 265.771 556.417 265.62 556.226 265.62H555.61C555.42 265.62 555.269 265.771 555.269 265.961V266.577C555.269 266.768 555.42 266.919 555.61 266.919Z" strokeWidth="0.974156" strokeMiterlimit="10" stroke="currentColor" />
        <path d="M552.329 270.815C552.52 270.815 552.671 270.664 552.671 270.474V269.858C552.671 269.667 552.52 269.516 552.329 269.516H551.714C551.523 269.516 551.372 269.667 551.372 269.858V270.474C551.372 270.664 551.523 270.815 551.714 270.815H552.329Z" strokeWidth="0.974156" strokeMiterlimit="10" stroke="currentColor" />
        <path d="M555.61 270.815H556.226C556.417 270.815 556.568 270.664 556.568 270.474V269.858C556.568 269.667 556.417 269.516 556.226 269.516H555.61C555.42 269.516 555.269 269.667 555.269 269.858V270.474C555.269 270.664 555.42 270.815 555.61 270.815Z" strokeWidth="0.974156" strokeMiterlimit="10" stroke="currentColor" />
        <path d="M548.125 275.361L559.815 275.361" strokeWidth="0.974156" strokeMiterlimit="10" strokeLinecap="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function UserIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-575.401 -261.074)`}>
        <path d="M586.818 267.756C586.818 270.371 584.699 272.491 582.084 272.491C579.469 272.491 577.35 270.371 577.35 267.756C577.35 265.142 579.469 263.022 582.084 263.022C584.699 263.022 586.818 265.142 586.818 267.756Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M583.357 266.354C583.357 267.057 582.787 267.626 582.084 267.626C581.381 267.626 580.811 267.057 580.811 266.354C580.811 265.651 581.381 265.081 582.084 265.081C582.787 265.081 583.357 265.651 583.357 266.354Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M579.447 271.504V270.452C579.502 269.789 580.083 269.295 580.746 269.348H583.409C584.071 269.299 584.649 269.79 584.708 270.452V271.504" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function Remove2Icon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-601.379 -261.074)`}>
        <path d="M603.34 264.36H612.406" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M604.516 264.36H611.445C611.621 264.36 611.763 264.502 611.763 264.678V271.601C611.763 272.136 611.33 272.569 610.796 272.569H605.165C604.631 272.569 604.197 272.136 604.197 271.601V264.678C604.197 264.502 604.34 264.36 604.516 264.36Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M606.607 262.048H609.354C609.763 262.048 610.094 262.379 610.094 262.788V263.62C610.094 264.028 609.763 264.36 609.354 264.36H606.607C606.198 264.36 605.866 264.028 605.866 263.62V262.788C605.866 262.379 606.198 262.048 606.607 262.048Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M606.769 266.769V270.159" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M609.185 266.782V270.172" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function SupportIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-627.356 -261.074)`}>
        <path d="M638.585 267.568C638.585 270.183 636.465 272.302 633.851 272.302C631.236 272.302 629.116 270.183 629.116 267.568C629.116 264.953 631.236 262.834 633.851 262.834C636.465 262.834 638.585 264.953 638.585 267.568Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M632.591 265.828C632.829 265.158 633.514 264.757 634.215 264.877C634.915 264.997 635.428 265.604 635.429 266.315C635.429 267.289 633.967 267.776 633.967 267.776" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M633.766 270.861C634.125 270.861 634.416 270.57 634.416 270.211C634.416 269.853 634.125 269.562 633.766 269.562C633.408 269.562 633.117 269.853 633.117 270.211C633.117 270.57 633.408 270.861 633.766 270.861Z" fill="currentColor" />
        <path d="M633.766 267.776V268.503" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function I2faIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-653.334 -261.074)`}>
        <path d="M662.374 269.594V271.718C662.374 272.435 661.792 273.017 661.075 273.017H656.393C655.675 273.017 655.094 272.435 655.094 271.718V263.749C655.094 263.032 655.675 262.451 656.393 262.451H661.075C661.792 262.451 662.374 263.032 662.374 263.749V264.107" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M655.269 271.036H662.049" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M660.452 266.75H664.192C664.486 266.75 664.725 266.988 664.725 267.282V268.945C664.725 269.239 664.486 269.478 664.192 269.478H660.452C660.157 269.478 659.919 269.239 659.919 268.945V267.282C659.919 266.988 660.157 266.75 660.452 266.75Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M661.023 266.523V265.652C661.023 264.838 661.683 264.178 662.497 264.178C663.311 264.178 663.972 264.838 663.972 265.652V266.75" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-679.311 -261.074)`}>
        <path d="M688.092 265.73C688.092 267.75 686.455 269.387 684.435 269.387C682.416 269.387 680.779 267.75 680.779 265.73C680.779 263.711 682.416 262.074 684.435 262.074C686.455 262.074 688.092 263.711 688.092 265.73Z" strokeWidth="0.974156" stroke="currentColor" />
        <path d="M687.273 268.796L690.683 272.452" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function BackArrowIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-705.289 -261.074)`}>
        <path d="M717.12 267.568C717.12 270.516 714.731 272.905 711.783 272.905C708.835 272.905 706.446 270.516 706.446 267.568C706.446 264.62 708.835 262.231 711.783 262.231C714.731 262.231 717.12 264.62 717.12 267.568Z" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M712.356 265.72L710.496 267.727L712.356 269.658" strokeWidth="0.974156" strokeLinecap="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function PointerIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-731.266 -261.074)`}>
        <path d="M736.527 268.729V263.939C736.527 263.939 736.642 263.361 737.133 263.38C737.423 263.398 737.68 263.574 737.802 263.838L738.1 266.327C738.1 266.327 740.282 266.689 741.199 267.606C741.199 267.606 741.987 271.099 739.457 271.585C739.457 271.585 736.362 271.984 734.075 268.422C734.089 268.408 734.538 267.12 736.527 268.729Z" fill="white" strokeWidth="0.974156" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function InfoIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-757.244 -261.074)`}>
        <path d="M769.15 267.568C769.15 270.557 766.727 272.98 763.738 272.98C760.749 272.98 758.326 270.557 758.326 267.568C758.326 264.579 760.749 262.156 763.738 262.156C766.727 262.156 769.15 264.579 769.15 267.568Z" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M763.738 269.733V267.568" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M763.738 265.403H763.744" strokeWidth="1.0824" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function OfficeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-802.704 -259.775)`}>
        <path d="M814.394 272.114V261.195C814.394 260.416 813.739 259.775 812.944 259.775H805.454C804.659 259.775 804.003 260.416 804.003 261.195V272.114M809.523 272.114H808.244V271.14C808.244 270.692 808.624 270.316 809.086 270.316H809.315C809.773 270.316 810.157 270.688 810.157 271.14V272.114H809.523Z" strokeWidth="0.974156" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M806.943 263.671H807.558C807.749 263.671 807.9 263.521 807.9 263.33V262.714C807.9 262.523 807.749 262.373 807.558 262.373H806.943C806.752 262.373 806.601 262.523 806.601 262.714V263.33C806.601 263.521 806.752 263.671 806.943 263.671Z" strokeWidth="0.974156" strokeMiterlimit="10" stroke="currentColor" />
        <path d="M810.839 263.671H811.455C811.646 263.671 811.796 263.521 811.796 263.33V262.714C811.796 262.523 811.646 262.373 811.455 262.373H810.839C810.648 262.373 810.498 262.523 810.498 262.714V263.33C810.498 263.521 810.648 263.671 810.839 263.671Z" strokeWidth="0.974156" strokeMiterlimit="10" stroke="currentColor" />
        <path d="M807.558 267.568C807.749 267.568 807.9 267.417 807.9 267.226V266.611C807.9 266.42 807.749 266.269 807.558 266.269H806.943C806.752 266.269 806.601 266.42 806.601 266.611V267.226C806.601 267.417 806.752 267.568 806.943 267.568H807.558Z" strokeWidth="0.974156" strokeMiterlimit="10" stroke="currentColor" />
        <path d="M810.839 267.568H811.455C811.646 267.568 811.796 267.417 811.796 267.226V266.611C811.796 266.42 811.646 266.269 811.455 266.269H810.839C810.648 266.269 810.498 266.42 810.498 266.611V267.226C810.498 267.417 810.648 267.568 810.839 267.568Z" strokeWidth="0.974156" strokeMiterlimit="10" stroke="currentColor" />
        <path d="M803.354 272.114L815.044 272.114" strokeWidth="0.974156" strokeMiterlimit="10" strokeLinecap="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

export function Office4Icon(props: IconProps) {
  return (
    <Icon {...props}>
      <g transform={`scale(${S}) translate(-781.922 -259.775)`}>
        <path d="M793.612 272.114V261.195C793.612 260.416 792.957 259.775 792.162 259.775H784.672C783.877 259.775 783.221 260.416 783.221 261.195V272.114M788.741 272.114H787.462V270.491C787.462 270.043 787.842 269.667 788.304 269.667H788.533C788.991 269.667 789.375 270.039 789.375 270.491V272.114H788.741Z" strokeWidth="0.974156" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M786.331 264.321H787.255C787.541 264.321 787.767 264.095 787.767 263.808V262.885C787.767 262.599 787.541 262.373 787.255 262.373H786.331C786.045 262.373 785.819 262.599 785.819 262.885V263.808C785.819 264.095 786.045 264.321 786.331 264.321Z" fill="currentColor" />
        <path d="M789.579 264.321H790.502C790.788 264.321 791.014 264.095 791.014 263.808V262.885C791.014 262.599 790.788 262.373 790.502 262.373H789.579C789.292 262.373 789.066 262.599 789.066 262.885V263.808C789.066 264.095 789.292 264.321 789.579 264.321Z" fill="currentColor" />
        <path d="M787.255 267.568C787.541 267.568 787.767 267.342 787.767 267.056V266.132C787.767 265.846 787.541 265.62 787.255 265.62H786.331C786.045 265.62 785.819 265.846 785.819 266.132V267.056C785.819 267.342 786.045 267.568 786.331 267.568H787.255Z" fill="currentColor" />
        <path d="M789.579 267.568H790.502C790.788 267.568 791.014 267.342 791.014 267.056V266.132C791.014 265.846 790.788 265.62 790.502 265.62H789.579C789.292 265.62 789.066 265.846 789.066 266.132V267.056C789.066 267.342 789.292 267.568 789.579 267.568Z" fill="currentColor" />
        <path d="M782.572 272.114L794.262 272.114" strokeWidth="0.974156" strokeMiterlimit="10" strokeLinecap="round" stroke="currentColor" />
      </g>
    </Icon>
  );
}

/** Every icon with its Figma name, for the docs page. */
export const allIcons = [
  { name: "Upload-cloud", Icon: UploadCloudIcon },
  { name: "Bin", Icon: BinIcon },
  { name: "Edit", Icon: EditIcon },
  { name: "Balance", Icon: BalanceIcon },
  { name: "Chart", Icon: ChartIcon },
  { name: "Compliance", Icon: ComplianceIcon },
  { name: "Activity", Icon: ActivityIcon },
  { name: "Group", Icon: GroupIcon },
  { name: "Card", Icon: CardIcon },
  { name: "Home", Icon: HomeIcon },
  { name: "Org", Icon: OrgIcon },
  { name: "Limits", Icon: LimitsIcon },
  { name: "Partners", Icon: PartnersIcon },
  { name: "Product", Icon: ProductIcon },
  { name: "GoAML Laundering", Icon: GoamlLaunderingIcon },
  { name: "Profile", Icon: ProfileIcon },
  { name: "Compliance 2", Icon: Compliance2Icon },
  { name: "Onboarding", Icon: OnboardingIcon },
  { name: "Rates", Icon: RatesIcon },
  { name: "Send", Icon: SendIcon },
  { name: "Journal", Icon: JournalIcon },
  { name: "Reports", Icon: ReportsIcon },
  { name: "Arrow back", Icon: ArrowBackIcon },
  { name: "External link", Icon: ExternalLinkIcon },
  { name: "Percent", Icon: PercentIcon },
  { name: "Return", Icon: ReturnIcon },
  { name: "Clock", Icon: ClockIcon },
  { name: "X-circle", Icon: XCircleIcon },
  { name: "Error", Icon: ErrorIcon },
  { name: "Zone", Icon: ZoneIcon },
  { name: "Chevron down", Icon: ChevronDownIcon },
  { name: "Reversals", Icon: ReversalsIcon },
  { name: "Arrow down", Icon: ArrowDownIcon },
  { name: "Warning", Icon: WarningIcon },
  { name: "Activity 2", Icon: Activity2Icon },
  { name: "Chevron left", Icon: ChevronLeftIcon },
  { name: "System", Icon: SystemIcon },
  { name: "Cancel", Icon: CancelIcon },
  { name: "Arrow up", Icon: ArrowUpIcon },
  { name: "Chevron right", Icon: ChevronRightIcon },
  { name: "Transactions", Icon: TransactionsIcon },
  { name: "Small arrow down", Icon: SmallArrowDownIcon },
  { name: "Scale", Icon: ScaleIcon },
  { name: "Chevron up", Icon: ChevronUpIcon },
  { name: "Edit 2", Icon: Edit2Icon },
  { name: "Approve", Icon: ApproveIcon },
  { name: "Filter", Icon: FilterIcon },
  { name: "Doc", Icon: DocIcon },
  { name: "Red info", Icon: RedInfoIcon },
  { name: "Log out", Icon: LogOutIcon },
  { name: "Upload", Icon: UploadIcon },
  { name: "Download", Icon: DownloadIcon },
  { name: "Paperclip", Icon: PaperclipIcon },
  { name: "Check", Icon: CheckIcon },
  { name: "Bell", Icon: BellIcon },
  { name: "Chat", Icon: ChatIcon },
  { name: "Share", Icon: ShareIcon },
  { name: "Copy", Icon: CopyIcon },
  { name: "Send-2", Icon: Send2Icon },
  { name: "Chat-2", Icon: Chat2Icon },
  { name: "Arrow Front", Icon: ArrowFrontIcon },
  { name: "Lock", Icon: LockIcon },
  { name: "View", Icon: ViewIcon },
  { name: "Non-view", Icon: NonViewIcon },
  { name: "Plus", Icon: PlusIcon },
  { name: "Minus", Icon: MinusIcon },
  { name: "Cancel 2", Icon: Cancel2Icon },
  { name: "More", Icon: MoreIcon },
  { name: "Calendar", Icon: CalendarIcon },
  { name: "Asterisk", Icon: AsteriskIcon },
  { name: "Office 2", Icon: Office2Icon },
  { name: "User", Icon: UserIcon },
  { name: "Remove 2", Icon: Remove2Icon },
  { name: "Support", Icon: SupportIcon },
  { name: "2FA", Icon: I2faIcon },
  { name: "Search", Icon: SearchIcon },
  { name: "Back arrow", Icon: BackArrowIcon },
  { name: "Pointer", Icon: PointerIcon },
  { name: "Info", Icon: InfoIcon },
  { name: "Office", Icon: OfficeIcon },
  { name: "Office 4", Icon: Office4Icon },
] as const;
