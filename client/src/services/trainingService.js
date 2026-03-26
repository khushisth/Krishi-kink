const TRAININGS_STORAGE_KEY = 'krishi_trainings_bookings';

const trainings = [
    {
        id: 1,
        title: 'Organic Compost & Soil Health',
        category: 'Soil Management',
        location: 'Itahari Agriculture Resource Center',
        trainer: 'Agri Expert Sita Rai',
        date: '2026-04-10',
        time: '10:00 AM - 1:00 PM',
        seats: 40,
        language: 'Nepali',
        fee: 'Free',
        description: 'Learn low-cost composting, soil testing basics, and practical methods to increase soil fertility.'
    },
    {
        id: 2,
        title: 'Smart Irrigation for Small Farms',
        category: 'Water Management',
        location: 'Sunsari Farmer Hall',
        trainer: 'Irrigation Specialist Ram Bhatta',
        date: '2026-04-18',
        time: '9:30 AM - 12:30 PM',
        seats: 30,
        language: 'Nepali + Hindi',
        fee: 'Rs. 300',
        description: 'Hands-on guidance on drip setup, moisture monitoring, and reducing water waste in vegetable farming.'
    },
    {
        id: 3,
        title: 'Post-Harvest Handling & Value Addition',
        category: 'Market Readiness',
        location: 'Krishi-link Training Hub',
        trainer: 'Supply Chain Coach Anil Chaudhary',
        date: '2026-04-26',
        time: '11:00 AM - 2:00 PM',
        seats: 35,
        language: 'Nepali',
        fee: 'Rs. 200',
        description: 'Improve grading, packaging, and shelf-life while learning simple value-addition techniques for higher income.'
    },
    {
        id: 4,
        title: 'Digital Marketing for Farmers',
        category: 'Business Skills',
        location: 'Online (Google Meet)',
        trainer: 'Marketing Mentor Priya Karki',
        date: '2026-05-02',
        time: '6:00 PM - 8:00 PM',
        seats: 100,
        language: 'Nepali + English',
        fee: 'Free',
        description: 'Build your online presence, create product stories, and reach local buyers through social platforms.'
    },
    {
        id: 5,
        title: 'Integrated Pest Management Field Camp',
        category: 'Crop Protection',
        location: 'Dharan Demonstration Farm',
        trainer: 'Plant Pathologist Dr. Maya Shrestha',
        date: '2026-05-08',
        time: '9:00 AM - 12:00 PM',
        seats: 45,
        language: 'Nepali',
        fee: 'Rs. 250',
        description: 'Identify common pests early and apply low-residue controls using traps, biological agents, and safe spray timing.'
    },
    {
        id: 6,
        title: 'Seedling Nursery Management Workshop',
        category: 'Soil Management',
        location: 'Inaruwa Community Greenhouse',
        trainer: 'Horticulture Officer Binod Sapkota',
        date: '2026-05-14',
        time: '10:30 AM - 1:30 PM',
        seats: 35,
        language: 'Nepali + Maithili',
        fee: 'Free',
        description: 'Set up a resilient nursery, manage trays and media, and produce strong seedlings for better field survival.'
    },
    {
        id: 7,
        title: 'Agri-Finance and Loan Readiness Clinic',
        category: 'Business Skills',
        location: 'Biratnagar SME Center',
        trainer: 'Rural Finance Advisor Suresh Kandel',
        date: '2026-05-21',
        time: '2:00 PM - 5:00 PM',
        seats: 60,
        language: 'Nepali',
        fee: 'Rs. 150',
        description: 'Prepare farm records, cash-flow plans, and documents needed to access agriculture loans and grants.'
    },
    {
        id: 8,
        title: 'Farmer Producer Group Networking Event',
        category: 'Market Readiness',
        location: 'Krishi-link Partner Hall, Itahari',
        trainer: 'Community Lead Rupa Poudel',
        date: '2026-05-29',
        time: '11:00 AM - 3:00 PM',
        seats: 120,
        language: 'Nepali + Hindi',
        fee: 'Free',
        description: 'Meet buyers, logistics partners, and fellow producers to build group sales channels and seasonal contracts.'
    },
    {
        id: 9,
        title: 'Protected Cultivation in Polyhouse',
        category: 'Water Management',
        location: 'Saptari Agri Innovation Lab',
        trainer: 'Greenhouse Specialist Arjun Magar',
        date: '2026-06-04',
        time: '10:00 AM - 1:00 PM',
        seats: 30,
        language: 'Nepali',
        fee: 'Rs. 400',
        description: 'Learn temperature control, fertigation routines, and crop planning for high-value vegetables in polyhouse systems.'
    },
    {
        id: 10,
        title: 'Women Farmers Leadership Circle',
        category: 'Business Skills',
        location: 'Online (Zoom)',
        trainer: 'Leadership Coach Nisha Adhikari',
        date: '2026-06-12',
        time: '5:00 PM - 7:00 PM',
        seats: 80,
        language: 'Nepali + English',
        fee: 'Free',
        description: 'A peer-learning event focused on decision-making, negotiation, and enterprise leadership for women in agriculture.'
    },
    {
        id: 11,
        title: 'Organic Certification Process Deep Dive',
        category: 'Market Readiness',
        location: 'Koshi Provincial Agriculture Office',
        trainer: 'Certification Consultant Hari Ghimire',
        date: '2026-06-20',
        time: '9:30 AM - 12:30 PM',
        seats: 50,
        language: 'Nepali',
        fee: 'Rs. 350',
        description: 'Understand inspection requirements, farm documentation, and timelines to secure and maintain organic certification.'
    },
    {
        id: 12,
        title: 'Monsoon Preparedness Field Event',
        category: 'Crop Protection',
        location: 'Morang Resilience Farm',
        trainer: 'Disaster Risk Trainer Kamal Thapa',
        date: '2026-06-27',
        time: '8:30 AM - 11:30 AM',
        seats: 70,
        language: 'Nepali',
        fee: 'Free',
        description: 'Prepare drainage plans, disease prevention steps, and emergency crop protection practices before peak monsoon.'
    }
];

const readBookings = () => {
    try {
        return JSON.parse(localStorage.getItem(TRAININGS_STORAGE_KEY) || '{}');
    } catch (error) {
        return {};
    }
};

const writeBookings = (bookingsByUser) => {
    localStorage.setItem(TRAININGS_STORAGE_KEY, JSON.stringify(bookingsByUser));
};

const trainingService = {
    getTrainings: async () => {
        return { success: true, data: trainings };
    },

    getMyBookedTrainingIds: async (userId) => {
        const bookingsByUser = readBookings();
        return { success: true, data: bookingsByUser[userId] || [] };
    },

    toggleBooking: async (userId, trainingId) => {
        const bookingsByUser = readBookings();
        const currentBookings = bookingsByUser[userId] || [];
        const isAlreadyBooked = currentBookings.includes(trainingId);

        const updatedBookings = isAlreadyBooked
            ? currentBookings.filter((id) => id !== trainingId)
            : [...currentBookings, trainingId];

        bookingsByUser[userId] = updatedBookings;
        writeBookings(bookingsByUser);

        return {
            success: true,
            data: {
                bookedTrainingIds: updatedBookings,
                action: isAlreadyBooked ? 'cancelled' : 'booked'
            }
        };
    }
};

export default trainingService;
