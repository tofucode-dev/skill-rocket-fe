module.exports = {
  displayName: 'coaches-feature-league-of-legends-coach',
  preset: '../../../../jest.preset.js',
  transform: {
    '^.+\\.[tj]sx?$': 'babel-jest'
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
  coverageDirectory:
    '../../../../coverage/libs/coaches/feature/league-of-legends-coach'
};
