import { LoginUser, registerUser } from "../services/user-service.js";

export const login = async(req, res) => {
    const userInfo = req.body;
    try {
        const doc = await LoginUser(userInfo);
        if(doc && doc._id){
            res.json({
            message: 'Login successfully',
            id: doc._id,
            email: doc.email
        })

        }else{
            res.json({message:'invalid email or pass'})
        }

        
    } catch (err) {
        console.log('login fail', err);
        res.status(400).json({
            error: err.message
        });
    };
    
};

export const register = async (req, res) => {
    const userInfo = req.body;

    try {
        const doc = await registerUser(userInfo);

        res.json({
            message: 'Register successfully',
            id: doc._id
        });
    } catch (err) {
        console.log('register fail', err);
        res.status(500).json({
            error: 'Something went wrong during register'
        });
    }
};

export const home = (req, res) => {
    res.send('<h1> URL shortener Project</h1>');
};