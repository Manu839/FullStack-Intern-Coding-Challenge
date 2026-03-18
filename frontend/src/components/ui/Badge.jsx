import React from 'react';

const Badge = ({ role }) => {
  const styles = {
    admin: 'bg-primary/20 text-primary',
    user: 'bg-success/20 text-success',
    owner: 'bg-warning/20 text-warning',
  };

  const style = styles[role] || styles.user;

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium uppercase tracking-wider ${style}`}>
      {role}
    </span>
  );
};

export default Badge;
