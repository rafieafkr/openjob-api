export const up = (pgm) => {
  pgm.addColumns('companies', {
    owner: {
      type: 'VARCHAR(50)',
      references: '"users"',
      onDelete: 'SET NULL',
    },
  });

  pgm.addColumns('jobs', {
    owner: {
      type: 'VARCHAR(50)',
      references: '"users"',
      onDelete: 'SET NULL',
    },
  });
};

export const down = (pgm) => {
  pgm.dropColumns('jobs', ['owner']);
  pgm.dropColumns('companies', ['owner']);
};
