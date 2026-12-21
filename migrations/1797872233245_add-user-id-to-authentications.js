export const up = (pgm) => {
  pgm.addColumns('authentications', {
    user_id: {
      type: 'VARCHAR(50)',
      notNull: true,
      references: '"users"',
      onDelete: 'CASCADE',
    },
  });

  pgm.addConstraint('authentications', 'authentications_pkey', {
    primaryKey: 'token',
  });
};

export const down = (pgm) => {
  pgm.dropConstraint('authentications', 'authentications_pkey');
  pgm.dropColumns('authentications', ['user_id']);
};
