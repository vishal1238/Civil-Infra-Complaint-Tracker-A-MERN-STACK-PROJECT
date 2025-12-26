const axios = require('axios');

const testLogin = async () => {
    try {
        console.log('Testing login...');
        const response = await axios.post('http://127.0.0.1:5000/api/auth/login', {
            email: 'admin@example.com',
            password: 'adminpassword123'
        });
        console.log('Login Success!');
        console.log('Status:', response.status);
        console.log('Token:', response.data.token ? 'Received' : 'Missing');
    } catch (error) {
        console.error('Login Failed!');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
        } else {
            console.error('Error:', error.message);
        }
    }
};

testLogin();
