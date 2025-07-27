// middlewares/timer.js
module.exports = async function measureRequestTime(req, res, next) {
  req.startTime = Date.now();
  res.on('finish', () => {
    req.duration = Date.now() - req.startTime;
  });
  next();
};
