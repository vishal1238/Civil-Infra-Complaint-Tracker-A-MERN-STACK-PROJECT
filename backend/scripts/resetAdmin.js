const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('../models/User');

// Load env vars
dotenv.config();

const resetAdmin = async () => {
    try {
        console.log('Connecting to MongoDB...');
        console.log('URI Defined:', !!process.env.MONGO_URI);
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        const adminEmail = 'admin@example.com';
        const adminPassword = 'adminpassword123';

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(adminPassword, salt);

        // Check if admin exists
        let admin = await User.findOne({ email: adminEmail });

        if (admin) {
            admin.password = hashedPassword;
            admin.role = 'admin';
            await admin.save();
            console.log('Admin user updated successfully');
        } else {
            admin = await User.create({
                name: 'Admin User',
                email: adminEmail,
                password: hashedPassword,
                role: 'admin'
            });
            console.log('Admin user created successfully');
        }

        console.log(`Email: ${adminEmail}`);
        console.log(`Password: ${adminPassword}`);

        process.exit();
    } catch (error) {
        console.error('Reset Script Error:', error.message);
        process.exit(1);
    }
};

resetAdmin();
