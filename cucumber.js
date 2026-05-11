module.exports = {
  default: {
    require: [
      'steps/*.js',
      'hooks/*.js'
    ],
    format: ['progress'],
    paths: ['features/*.feature']
  }
}