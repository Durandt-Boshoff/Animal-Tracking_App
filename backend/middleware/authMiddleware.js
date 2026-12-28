const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

const authClient = createClient(
    supabaseUrl,
    supabaseKey
);

const authenticateUser = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Authentication required'
            });
        }

        const token = authHeader.split(' ')[1];

        const { data, error } = await authClient.auth.getUser(token);

        if (error || !data.user) {
            return res.status(401).json({
                message: 'Invalid or expired access token'
            });
        }

        req.user = data.user;

        req.supabase = createClient(
            supabaseUrl,
            supabaseKey,
            {
                global: {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                },
                auth: {
                    autoRefreshToken: false,
                    persistSession: false
                }
            }
        );

        next();

    } catch (error) {
        console.error('Authentication error:', error);
        
        return res.status(500).json({
            message: 'Authentication failed',
        });
    }
};

module.exports = authenticateUser;