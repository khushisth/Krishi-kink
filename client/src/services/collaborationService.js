const STORAGE_KEY = 'krishi_business_collaboration_posts_v1';

const defaultPosts = [
    {
        id: 'seed-1',
        type: 'Collective Project',
        title: 'Community Drip Irrigation Expansion',
        description: 'Looking for farmer groups to co-run a low-cost drip irrigation expansion project in Sunsari and Morang.',
        location: 'Sunsari',
        contact: 'projects@agri-alliance.org',
        postedBy: 'Agri Alliance Pvt. Ltd.',
        createdAt: '2026-03-12T09:00:00.000Z'
    },
    {
        id: 'seed-2',
        type: 'Fertilizer Distribution',
        title: 'Organic Fertilizer Distribution Program',
        description: 'Subsidized organic fertilizer kits for smallholder farmers with a short training session included.',
        location: 'Itahari',
        contact: 'support@greeninputs.com',
        postedBy: 'Green Inputs Cooperative',
        createdAt: '2026-03-14T11:30:00.000Z'
    },
    {
        id: 'seed-3',
        type: 'Sustainable Initiative',
        title: 'Soil Regeneration Demonstration Plots',
        description: 'Partner farmers needed to host demonstration plots for compost, cover crops, and reduced tillage methods.',
        location: 'Dharan',
        contact: 'fieldteam@sustainfarm.org',
        postedBy: 'SustainFarm Foundation',
        createdAt: '2026-03-16T08:15:00.000Z'
    }
];

const readPosts = () => {
    try {
        const existing = localStorage.getItem(STORAGE_KEY);
        if (!existing) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPosts));
            return defaultPosts;
        }

        return JSON.parse(existing);
    } catch (error) {
        return defaultPosts;
    }
};

const writePosts = (posts) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
};

const collaborationService = {
    getAllPosts: async () => {
        const posts = readPosts().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        return { success: true, data: posts };
    },

    createPost: async (postInput) => {
        const posts = readPosts();
        const newPost = {
            id: `post-${Date.now()}`,
            type: postInput.type,
            title: postInput.title,
            description: postInput.description,
            location: postInput.location,
            contact: postInput.contact,
            postedBy: postInput.postedBy,
            createdAt: new Date().toISOString()
        };

        const updated = [newPost, ...posts];
        writePosts(updated);

        return { success: true, data: newPost };
    }
};

export default collaborationService;