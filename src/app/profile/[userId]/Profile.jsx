'use client'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getUserData, loggedUserHome, loggedUserJoinedOn, loggedUserMail, loggedUserName } from '@/app/slices/User'
import { useRouter } from 'next/navigation'
import profileStyles from '@/styles/Profile.module.css'
import { PostApi } from '@/lib/ApiCall'
import Loader from '@/components/Loader'
import PopUp from '@/components/PopUp'
import { getUserLocation } from '@/utils/Functions'

const Profile = ({ paramsValue }) => {

    const router = useRouter();
    const dispatch = useDispatch();

    const name = useSelector(loggedUserName);
    const mail = useSelector(loggedUserMail);
    const joinedOn = useSelector(loggedUserJoinedOn);
    const home = useSelector(loggedUserHome);

    const [isLoading, setIsLoading] = useState(false);
    const [showAddEdit, setShowAddEdit] = useState(false);
    const [place, setPlace] = useState('');
    const [popup, setPopup] = useState({
        show: false,
        message: '',
        image: ''
    });

    useEffect(() => {
        if (paramsValue !== name) router.replace('/');
    }, [paramsValue]);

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
                setPopup({ show: true, image: 'successAnimation', message: response.data.Message });
                setShowAddEdit(false);
                setPlace('');
            }
        } catch (error) {
            console.error('Error While Add/Edit Home :', error)
            setPopup({ show: true, image: 'images/Alert.svg', message: response.data.Message });
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className=" PROFILE_GRID
            grid gap-2 grid-cols-6 grid-rows-5 
            md:grid-cols-5 md:grid-rows-4"
        >
            <div className={`flex flex-col ${profileStyles.gridBox}
                col-span-6 row-span-2 
                md:col-span-2 md:row-span-3`}
            >
                <div className="mx-auto">
                    <img src="/images/User.jpg" className='w-[95px] md:w-[250px] rounded-full' />
                    <p className={profileStyles.name}>{name}</p>
                </div>
            </div>
            <div
                className={`flex flex-col ${profileStyles.gridBox}
                    col-span-6 row-start-3
                    md:col-start-3 md:col-span-3 md:row-start-auto
                `}
            >
                <label className={profileStyles.contentHeading} htmlFor="mail">Mail ID</label>
                <p className={profileStyles.contentValue}>{mail}</p>
            </div>
            <div
                className={`flex flex-col ${profileStyles.gridBox}
                    col-span-6 row-start-4 
                    md:col-start-3 md:col-span-3 md:row-start-2
                `}
            >
                <label className={profileStyles.contentHeading} htmlFor="joinedOn">Joined On</label>
                <p className={profileStyles.contentValue}>{new Date(joinedOn).toLocaleDateString("en-GB")}</p>
            </div>
            <div
                className={`flex flex-col ${profileStyles.gridBox}
                    col-span-6 row-start-5
                    md:col-start-3 md:col-span-3 md:row-start-3 md:row-span-2
                `}
            >
                <label className={profileStyles.contentHeading} htmlFor="Recent">Home</label>
                <p className={profileStyles.contentValue}>{home.place}</p>
                <button className='bg-[#0957DE] text-white text-sm w-1/2 py-2 rounded-lg mt-3 cursor-pointer' onClick={() => setShowAddEdit(!showAddEdit)}>
                    {home.place != "" ? "Edit" : "Add"} Home Location
                </button>
                {showAddEdit && <div className='flex items-center mt-3'>
                    <input
                        placeholder='Enter location to add home'
                        className='bg-white text-[#0957DE] p-2 border rounded-lg mr-3'
                        value={place}
                        onChange={(e) => setPlace(e.target.value)}
                    />
                    <p className="text-white bg-[#0957DE] py-2 px-3 rounded-lg mr-3 cursor-pointer" onClick={() => addEditHome('place')}>
                        Add
                    </p>
                    <p className="bg-white py-2 px-3 rounded-lg cursor-pointer" onClick={() => addEditHome('locate')}>
                        📍
                    </p>
                </div>}
            </div>
            {isLoading && <Loader />}
            <PopUp
                show={popup.show}
                onClose={() =>
                    setPopup({ show: false, message: '', image: '' })
                }
                closeBtn={true}
                message={popup.message}
                image={popup.image}
            />
        </div>
    )
}

export default Profile