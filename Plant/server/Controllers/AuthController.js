const UserModel = require('../Models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const nodemailer = require('nodemailer');

const signup = async (req, res) => {
    try {
        const {name, email, password, role, location, soilType, climate, experience, sunlightAvailbility} = req.body;
        const { preferredPlantType = [] } = req.body;
        const existingUser = await UserModel.findOne({email});
        if(existingUser) {
            return res.status(409).json({message: 'user already exist please login'})
        }
        const newUser = new UserModel({
            name,
            email, 
            password, 
            role, 
            location, 
            soilType, 
            climate,
            experience,
            sunlightAvailbility,
            preferredPlantType,
        })
        newUser.password = await bcrypt.hash(password, 10);
        await newUser.save()
        res.status(200).json({
            message: "Signup successfully",
            success: true,
        })

    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            success: false,
            error: error.message, 
        });
    
    }
}


const login = async (req, res) => {
    try {
        const {email, password} = req.body;
        const userExist = await UserModel.findOne({email});        
        if(!userExist) {
            return res.status(409).json({message: 'user does not registered please signup'})
        }
        const isPassMatch = await bcrypt.compare(password, userExist.password);
        if(!isPassMatch) {
            return res.status(403).json({
                message: "password is incorrect",
                success: false
            })
        }
        const jwtToken = jwt.sign(
            {email: userExist.email, _id: userExist._id},
            process.env.JWT_SECRET,
            {expiresIn: '24h'}
        )
        res.status(200).json({
            message: "login successfully",
            success: true,
            id: userExist.id,
            name: userExist.name,
            email,
            climate: userExist.climate,
            location: userExist.location, 
            soilType: userExist.soilType, 
            experience: userExist.experience, 
            sunlightAvailbility: userExist.sunlightAvailbility,
            preferredPlantType: userExist.preferredPlantType,
            role: userExist.role,
            jwtToken,
        })

    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            success: false,
            error: error.message,
        })
    }
}

const changePassword = async (req, res) => {
    try {
        const { id } = req.params;
        const {oldPassword, newPassword} = req.body;
        if (oldPassword === newPassword) {
            return res.status(400).json({ 
                message: 'New password must be different', 
                success: false 
            });
        }
        const user = await UserModel.findById(id);
        if(!user) {
            return res.status(404).json({
                message: "user does not exist",
                success: false,
            })
        }
        const isPassMatch = await bcrypt.compare(oldPassword, user.password);
        if(!isPassMatch) {
            return res.status(400).json({
                message: "Old password is incorrect",
                success: false,
            })
        }
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        await user.save();

        res.status(200).json({
            message: 'Password updated successfully',
            success: true,
        });

    } catch (error) {
        res.status(500).json({
            message: 'Internal server error',
            success: false,
            error: error.message,
        });
    }
}

const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        // Find user by email
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: 'Email does not exist', success: false });
        }
        const resetLink = `${process.env.FE_URL}/auth/${user._id}/resetPassword`;

        const transporter = nodemailer.createTransport({
            host: process.env.MAIL_HOST,
            port: process.env.MAIL_PORT,
            secure: false,
            auth: {
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASSWORD,
            },
        });

        // Email template
        const mailOptions = {
            from: process.env.MAIL_FROM,
            to: email,
            subject: 'Reset Your Password - GardenZen',
            html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                <div style="max-width: 600px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; border-radius: 8px; background: #f9f9f9;">
                    <h2 style="text-align: center; color:rgb(76, 88, 7);">Password Reset Request</h2>
                    <p>Dear <strong>${user.name ?? 'User'}</strong>,</p>
                    <p>We received a request to reset your password for your <strong>GardenZen</strong> account.</p>
                    
                    <p>click the button below to reset your password:</p>
                    <div style="text-align: center; margin: 20px 0;">
                        <a href="${resetLink}" style="display: inline-block; padding: 10px 20px; font-size: 16px; color: #fff; background-color:rgb(76, 88, 7); text-decoration: none; border-radius: 5px;">Reset Password</a>
                    </div>
                    <p>If you did not request a password reset, please ignore this email.</p>
                    <p>Best regards,</p>
                    <p style="font-weight: bold;">Admin Team, GardenZen</p>
                    <hr style="margin: 20px 0; border: 0; border-top: 1px solid #ddd;">
                    <p style="font-size: 12px; text-align: center; color: #666;">
                        If you need assistance, contact us at <a href="mailto:support@qms.vuswh.pk" style="color:rgb(76, 88, 7);">support@qms.gardenzen.pk</a>.
                    </p>
                </div>
            </div>
        `,
        };

        // Send email
        await transporter.sendMail(mailOptions);

        return res.status(200).json({
            message: 'Password reset instructions have been sent to your email',
            success: true,
        });

    } catch (error) {
        console.error('Error in forgot password flow:', error);
        return res.status(500).json({
            message: 'Internal server error',
            success: false,
        });
    }
};

const resetPassword = async (req, res) => {
    try {
      const { userId } = req.params;
      const { password } = req.body;
  
      const user = await UserModel.findById(userId);
      if (!user) return res.status(404).json({ message: 'User not found' });
  
      user.password = await bcrypt.hash(password, 10);
      
      await user.save();
  
      res.json({ message: 'Password has been reset successfully', success: true });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server error', success: false });
    }
  };
module.exports = {
    signup,
    login,
    changePassword,
    forgotPassword,
    resetPassword
}