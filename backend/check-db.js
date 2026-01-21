const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/mandarin_master')
  .then(async () => {
    console.log('Connected to MongoDB');
    
    const User = mongoose.model('User', new mongoose.Schema({}, { strict: false }), 'users');
    const users = await User.find({}).select('-passwordHash');
    
    console.log('\n=== USERS IN DATABASE ===');
    console.log(JSON.stringify(users, null, 2));
    console.log('\nTotal users:', users.length);
    
    const Lesson = mongoose.model('Lesson', new mongoose.Schema({}, { strict: false }), 'lessoncontents');
    const lessons = await Lesson.find({});
    
    console.log('\n=== LESSONS IN DATABASE ===');
    console.log('Total lessons:', lessons.length);
    lessons.forEach(l => console.log('HSK ' + l.hskLevel + ' Lesson ' + l.lessonNumber + ': ' + l.title));
    
    process.exit(0);
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });
