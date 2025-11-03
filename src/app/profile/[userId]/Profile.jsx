'use client'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getUserData, lastVisit, loggedUserHome, loggedUserJoinedOn, loggedUserMail, loggedUserName, userLoggedOn } from '@/app/slices/User'
import { useRouter } from 'next/navigation'
import profileStyles from '@/styles/Profile.module.css'
import { PostApi } from '@/utils/ApiCall'
import Loader from '@/components/Loader'
import PopUp from '@/components/PopUp'
import { camelCase, getUserLocation } from '@/utils/Functions'

const Profile = ({ paramsValue }) => {

    const router = useRouter();
    const dispatch = useDispatch();

    const name = useSelector(loggedUserName);
    const mail = useSelector(loggedUserMail);
    const joinedOn = useSelector(loggedUserJoinedOn);
    const home = useSelector(loggedUserHome);
    const loggedOn = useSelector(userLoggedOn);
    const lastVisitTime = useSelector(lastVisit);

    const [isLoading, setIsLoading] = useState(false);
    const [showAddEdit, setShowAddEdit] = useState(false);
    const [place, setPlace] = useState('');
    const [popup, setPopup] = useState({
        show: false,
        message: '',
        image: ''
    });

    // useEffect(() => {
    //     if (paramsValue !== name) router.replace('/');
    // }, [paramsValue]);

    const addEditHome = async (type) => {
        try {
            let location;
            if (type == 'locate') {
                location = await getUserLocation();
            }
            const payload = {
                type: 'add/edit',
                place: place,
                latitude: location?.latitude ?? '',
                longitude: location?.longitude ?? ''
            }
            setIsLoading(true);
            const response = await PostApi('Location/Home', payload);
            if (response.data !== null && response.data.Status === 'Success') {
                dispatch(getUserData());
                setPopup({ show: true, image: 'successAnimation', message: camelCase(response.data.Message) });
                setShowAddEdit(false);
                setPlace('');
            } else if (response.data !== null && response.data.Status === 'Fail') {
                setPopup({ show: true, image: '/images/Alert.svg', message: camelCase(response.data.Data) });
            }
        } catch (error) {
            console.error('Error While Add/Edit Home :', error)
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

            <div className="col-span-1 lg:col-span-4">
                <div className={`${profileStyles.profileCard} relative overflow-hidden group`}>
                    <div className="relative flex flex-col items-center p-8 text-center">
                        <div className="relative mb-6">
                            <div className={`${profileStyles.profileImageContainer}`}>
                                <img
                                    src="/images/User.jpg"
                                    alt="Profile"
                                    className={`${profileStyles.profileImage}`}
                                />
                            </div>
                            <div className={`${profileStyles.onlineIndicator}`}></div>
                        </div>
                        <h2 className={`${profileStyles.profileName}`}>{name}</h2>
                        <div className="flex gap-3 mt-4 opacity-80">
                            <span className={`${profileStyles.statusBadge} ${profileStyles.activeBadge}`}>
                                Active
                            </span>
                            <span className={`${profileStyles.statusBadge} ${profileStyles.verifiedBadge}`}>
                                ✓ Verified
                            </span>
                        </div>
                        <p className={`${profileStyles.activeStatus} mt-3`}>
                            Logged On: {new Date(loggedOn).toLocaleString("en-GB", { timeZone: "Asia/Kolkata" })}
                        </p>
                        {lastVisitTime &&
                            <p className={`${profileStyles.activeStatus} mt-3`}>
                                Last Visit: {new Date(lastVisitTime).toLocaleString("en-GB", { timeZone: "Asia/Kolkata" })}
                            </p>
                        }
                    </div>
                </div>
            </div>

            <div className="col-span-1 lg:col-span-8 space-y-6">
                <div className={`${profileStyles.infoCard} relative overflow-hidden group`}>
                    <div className="relative p-6">
                        <div className="flex items-center mb-4">
                            <div className={`${profileStyles.infoIcon} mr-4`}>
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3 className={`${profileStyles.infoTitle}`}>Email Address</h3>
                        </div>
                        <p className={`${profileStyles.infoValue}`}>{mail}</p>
                    </div>
                </div>

                <div className={`${profileStyles.infoCard} relative overflow-hidden group`}>
                    <div className="relative p-6">
                        <div className="flex items-center mb-4">
                            <div className={`${profileStyles.infoIcon} mr-4`}>
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3 className={`${profileStyles.infoTitle}`}>Member Since</h3>
                        </div>
                        <p className={`${profileStyles.infoValue}`}>
                            {new Date(joinedOn).toLocaleDateString("en-GB")}
                        </p>
                    </div>
                </div>

                <div className={`${profileStyles.infoCard} relative overflow-hidden group`}>
                    <div className="relative p-6">
                        <div className="flex items-center mb-4">
                            <div className={`${profileStyles.infoIcon} mr-4`}>
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <h3 className={`${profileStyles.infoTitle}`}>Home Location</h3>
                        </div>

                        <div className="space-y-4">
                            <p className={`${profileStyles.infoValue} mb-4`}>{home.place ? home.place : 'No home location set'}</p>
                            <button
                                className={`${profileStyles.editAddButton}`}
                                onClick={() => setShowAddEdit(!showAddEdit)}
                            >
                                {home.place ? 'Edit' : 'Add Home'} Location
                            </button>
                        </div>

                        {showAddEdit && (
                            <div className={`${profileStyles.locationInputContainer}`}>
                                <div className="flex flex-col sm:flex-row gap-3">
                                    <input
                                        placeholder="Enter your home location"
                                        className={`${profileStyles.locationInput}`}
                                        value={place}
                                        onChange={(e) => setPlace(e.target.value)}
                                    />
                                    <div className='flex gap-3'>
                                        <button
                                            className={`${profileStyles.saveButton}`}
                                            onClick={() => addEditHome('place')}
                                        >
                                            Update
                                        </button>
                                        <button
                                            className={`${profileStyles.locateButton}`}
                                            onClick={() => addEditHome('locate')}
                                            title="Use current location"
                                        >
                                            📍
                                        </button>
                                    </div>
                                </div>
                                <button
                                    className={`${profileStyles.cancelButton}`}
                                    onClick={() => setShowAddEdit(false)}
                                >
                                    Cancel
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            {isLoading && <Loader />}
            <PopUp
                show={popup.show}
                onClose={() => setPopup({ show: false, message: '', image: '' })}
                closeBtn={true}
                message={popup.message}
                image={popup.image}
            />
        </div>
    )
}

export default Profile