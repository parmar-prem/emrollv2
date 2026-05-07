import Badge from './Badge';

const TypeBadge = ({ type }) => {
  if (type === 'Hourly') return <Badge tone="green" outline>Hourly</Badge>;
  return <Badge tone="ink">Fixed</Badge>;
};

export default TypeBadge;
