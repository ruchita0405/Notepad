import ratelimit from '../config/upstash_rateLimit.js';

const rateLimiter = async (req, res, next) => {
    try{
        // Use a unique identifier for rate limiting (IP address is common), basically per user basis, so there may be username, user id as unique identifier
        // currently has applied rate limit as per ip address
        const identifier = req.ip || 'anonymous';
        const { success, limit, reset, remaining } = await ratelimit.limit(identifier);
        
        console.log(`Rate Limit: ${remaining}/${limit} requests remaining`);

        if(!success){
            return res.status(429).json({ 
                message: 'Too Many Requests, please try again later.',
                retryAfter: Math.ceil((reset - Date.now()) / 1000) + ' seconds'
            });
        }

        next();
    }
    catch(err){
        console.error('Rate Limiter Error:', err);
        next(err);
    }
}

export default rateLimiter;