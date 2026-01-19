import bcrypt from 'bcryptjs';
import { config } from '../config/config';
import { User } from '../modules/user/UserModel';

export const seedAdmin = async (): Promise<void> => {
    try {
        const adminEmail = config.admin.email;

        // Check if admin already exists
        const existingAdmin = await User.findOne({ email: adminEmail });

        if (existingAdmin) {
            console.log('✅ Admin already exists');
            return;
        }

        // Hash password (FIXED)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(
            config.admin.password,
            salt
        );

        // Create admin
        const user = new User({
            name: config.admin.name,
            email: adminEmail,
            password: hashedPassword, // ✅ now a STRING
            role: 'admin',
        });

        await user.save();

        console.log('🚀 Admin seeded successfully');
    } catch (error) {
        console.error('❌ Failed to seed admin:', error);
    }
};
