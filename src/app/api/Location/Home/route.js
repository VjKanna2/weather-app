import { isAuthUser } from "@/lib/auth/TokenAuth";
import { NextRequest, NextResponse } from "next/server";
import { ConnectDB } from "@/lib/database/ConnectDB";
import UserData from "@/lib/database/Models/UserSchema";
import axios from "axios";

const KEY = process.env.WEATHER_KEY;

export const POST = async (request) => {

    let { type, place, latitude, longitude } = await request.json();

    const response = await isAuthUser(request);
    if (response instanceof NextResponse) return response

    if (type == 'add/edit') {
        if (latitude && longitude) {
            let url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${KEY}`;
            try {
                const weather = await axios.get(url);
                const result = await weather.data;
                place = result.name;
            } catch (error) {
                return NextResponse.json({ 'Status': 'Fail', 'Data': error.response.data?.message }, { status: 200 });
            }
        } else if (place) {
            let url = `https://api.openweathermap.org/data/2.5/weather?q=${place}&units=metric&appid=${KEY}`
            try {
                const response = await axios.get(url);
                const result = await response.data;
                latitude = result.coord?.lat;
                longitude = result.coord?.lon;
            } catch (error) {
                return NextResponse.json({ 'Status': 'Fail', 'Data': error.response.data?.message }, { status: 200 });
            }
        }
    }

    await ConnectDB();

    await UserData.findByIdAndUpdate(response.id,
        {
            $set:
            {
                home: {
                    place: place,
                    latitude: latitude !== null ? Number(latitude) : '',
                    longitude: longitude !== null ? Number(longitude) : ''
                }
            }
        }
    )

    return NextResponse.json({ 'Status': 'Success', 'Message': 'Updated Successfully' })

}