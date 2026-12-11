import {
  FaStethoscope,
  FaChildren,
  FaUserGroup,
  FaHeartPulse,
  FaShieldHeart,
  FaSpa,
} from 'react-icons/fa6';

const ICON_MAP = {
  stethoscope: FaStethoscope,
  children: FaChildren,
  adults: FaUserGroup,
  heart: FaHeartPulse,
  shield: FaShieldHeart,
  lotus: FaSpa,
};

export function ServiceIcon({ iconKey, className = 'w-7 h-7' }) {
  const IconComponent = ICON_MAP[iconKey] || FaSpa;
  return <IconComponent className={className} aria-hidden="true" />;
}
