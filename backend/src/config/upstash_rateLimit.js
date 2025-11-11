const { RateLimit } = await import('@upstash/ratelimit');
const { Redis } = await import('@upstash/redis');
import dotenv from 'dotenv';


dotenv.config();
const ratelimit = new RateLimit({
  redis: Redis.fromEnv(),
  limiter: RateLimit.slidingWindow(10, '20 s'),
  analytics: true,
  prefix: '@upstash/ratelimit'
});

export default ratelimit;

// import { RateLimit } from '@upstash/ratelimit';
// import { Redis } from '@upstash/redis';
// import dotenv from 'dotenv';

// dotenv.config();

// // Create a new rate limiter, that allows 10 requests per 20 sec
// const ratelimit = new RateLimit({
//   redis: Redis.fromEnv(),
//   limiter: RateLimit.slidingWindow(10, '10 s'), // 10 requests 20 seconds
//   analytics: true,
//   prefix: '@upstash/ratelimit'
// });

// export default ratelimit;