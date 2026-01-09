'use client'
import React, { useEffect, useRef, useState } from 'react'
import { clearState, getUserData, loggedUserName, logOut, sessionStatus } from '@/app/slices/User';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { PostApi } from '@/utils/ApiCall';
import { LOGOUT } from '@/utils/Urls';
import PopUp from './PopUp';
import Loader from './Loader';

const Header = ({ resetpass = false }) => {

    const dispatch = useDispatch();
    const route = useRouter();
    const popupRef = useRef();

    const userName = useSelector(loggedUserName);
    const session = useSelector(sessionStatus);
    const isLoggedIn = session === 'loggedIn' ? true : false;

    const [isLoading, setIsLoading] = useState(false);
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [userClicked, setUserClicked] = useState(false);

    const [popup, setPopup] = useState({
        show: false,
        message: '',
        image: '',
    });

    const togglePopup = () => {
        setIsPopupOpen(!isPopupOpen);
    }

    useEffect(() => {
        route.prefetch('/login');
        route.prefetch('/');
        if (userName !== '') {
            route.prefetch(`/profile/${userName}`);
        }

        const handleClickOutside = (e) => {
            if (popupRef.current && !popupRef.current.contains(e.target)) {
                setIsPopupOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('touchstart', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('touchstart', handleClickOutside);
        }
    }, [])

    useEffect(() => {
        if (session === 'loggedOut') {
            logOutApi();
            dispatch(clearState());
            if (userClicked) {
                setPopup({ show: true, image: 'successAnimation', message: 'Logged Out Successfully!' });
                setUserClicked(false);
            } else {
                setPopup({ show: true, image: 'images/SessionEnded.png', message: 'Oops! Session Ended. Please Login Again' });
            }
        }
    }, [session]);

    useEffect(() => {
        dispatch(getUserData());
    }, [dispatch]);

    const navigateFromMenu = async (url) => {
        setIsLoading(true);
        setIsPopupOpen(false);

        if (url === 'logout') {
            try {
                setUserClicked(true);
                await dispatch(logOut()).unwrap();
            } catch (err) {
                console.error("Logout failed", err);
            }
        } else {
            route.push(url);
        }
        setIsLoading(false);
    }

    const logOutApi = async () => {
        try {
            setIsLoading(true);
            await PostApi(LOGOUT);
        } catch (error) {
            console.error('Logout Error :', error);
        } finally {
            setIsLoading(false);
        }
    }

    const popUpContents = [
        {
            label: 'Home', onClick: () => {
                setIsLoading(true);
                navigateFromMenu('/');
            }
        },
        ...(isLoggedIn ? [
            {
                label: 'Profile', onClick: () => {
                    setIsLoading(true);
                    navigateFromMenu(`/profile/${userName}`);
                }
            },
            {
                label: 'Log out', onClick: () => {
                    setIsLoading(true);
                    navigateFromMenu('logout');
                }
            },
        ] : [
            {
                label: 'Login', onClick: () => {
                    setIsLoading(true);
                    navigateFromMenu('/login')
                }
            },
        ])
    ];

    if (resetpass) {
        return (
            <div className='w-full py-3 px-6 flex justify-end items-center'>
                <img src="/images/Icon.png" data-aos="zoom-in" className='w-[75px] rounded-full' />
            </div>
        )
    }

    return (
        <div className='w-full py-3 px-6 flex justify-between items-center'>
            <img src="/images/Icon.png" data-aos="zoom-in" className='w-[75px] rounded-full' />

            <div className="relative">

                {userName !== '' ?
                    <p onClick={togglePopup} data-aos="zoom-in" className='text-white text-2xl bg-[#0957DE] py-2 px-4 rounded-full border-white cursor-pointer focus:ring-2 focus:ring-blue-500'>
                        {userName?.charAt(0).toUpperCase()}
                    </p>
                    :
                    <img src='/images/User.jpg' data-aos="zoom-in" className='notYetLoggedIn cursor-pointer' onClick={togglePopup} />
                }

                {isPopupOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-[2]" ref={popupRef}>
                        <div className="px-4 py-2 text-sm">
                            Hey, <span className='text-[#0957DE] font-bold'>{isLoggedIn ? userName : 'User'}!</span>
                        </div>
                        <ul>
                            {popUpContents.map((item, index) => (
                                <li
                                    key={index}
                                    onClick={item.onClick}
                                    className="text-sm font-semibold pl-6 py-2 rounded-md hover:bg-gray-100 hover:tracking-wider transition-all duration-300 ease-in-out cursor-pointer"
                                >
                                    {item.label}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
            {isLoading && <Loader />}
            <PopUp
                show={popup.show}
                onClose={() => {
                    setPopup({ show: false, message: '', image: '' });
                    window.location.reload();
                }}
                message={popup.message}
                image={popup.image}
            />
        </div>
    )
}

export default Header
