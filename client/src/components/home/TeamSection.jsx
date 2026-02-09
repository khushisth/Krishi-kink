import React, { useState, useEffect } from 'react';
import teamService from '../../services/teamService';
import { FiLinkedin, FiTwitter } from 'react-icons/fi';
import { useTranslation } from '../../hooks/useTranslation';
import './TeamSection.css';

const TeamSection = () => {
    const [team, setTeam] = useState([]);
    const [loading, setLoading] = useState(true);
    const { t } = useTranslation();

    useEffect(() => {
        fetchTeam();
    }, []);

    const fetchTeam = async () => {
        try {
            const response = await teamService.getPublic();
            setTeam(response.data || []);
        } catch (error) {
            console.error('Error fetching team:', error);
            setTeam([]);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <section className="team-section">
                <div className="team-container">
                    <div className="loading-text">{t('common.loading')}</div>
                </div>
            </section>
        );
    }

    return (
        <section className="team-section">
            <div className="team-container">
                <div className="team-header">
                    <h2>{t('about.team.title')}</h2>
                    <p>{t('about.team.subtitle')}</p>
                </div>
                <div className="team-grid">
                    {team.map((member) => {
                        const imageUrl = member.image 
                            ? (member.image.startsWith('http') ? member.image : `${process.env.REACT_APP_UPLOAD_URL}/${member.image}`)
                            : '/images/placeholder-avatar.jpg';

                        return (
                            <div key={member.id} className="team-card">
                                <div className="team-image">
                                    <img src={imageUrl} alt={member.name} />
                                </div>
                                <div className="team-info">
                                    <h3>{member.name}</h3>
                                    <span className="team-role">{member.role}</span>
                                    {member.bio && <p className="team-bio">{member.bio}</p>}
                                    <div className="team-social">
                                        {member.linkedin && (
                                            <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                                                <FiLinkedin />
                                            </a>
                                        )}
                                        {member.twitter && (
                                            <a href={member.twitter} target="_blank" rel="noopener noreferrer">
                                                <FiTwitter />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default TeamSection;
