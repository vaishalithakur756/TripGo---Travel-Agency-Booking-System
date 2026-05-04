const fs = require('fs');
const path = 'c:\\Users\\vaish\\Downloads\\TripGo\\TripGo---Travel-Agency-Booking-System-main\\frontend\\src\\components\\TourMap.jsx';
try {
    if (fs.existsSync(path)) {
        fs.unlinkSync(path);
        console.log('Successfully deleted TourMap.jsx');
    } else {
        console.log('TourMap.jsx does not exist');
    }
} catch (error) {
    console.error('Error deleting file:', error);
}
