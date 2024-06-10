import React, { Component } from 'react';
import './User.css';
import profile from '../../Assets/Icons/profile.jpg';
import highlights from '../../Assets/Icons/highlight.jpg';
import post1 from '../../Assets/Icons/post1.jpg';
import post2 from '../../Assets/Icons/post2.jpg';
import post3 from '../../Assets/Icons/post3.jpg';

interface UserState {

}

class User extends Component<any, UserState> {
    constructor(props: {}) {
        super(props);
        this.state = {};
    }
    render() {
        return (
            <div className="bg-gray-100">
                <div className="container mx-auto px-36 py-16">
                    <div className="flex items-center mb-4">
                        <div className="mr-8">
                            <img src={ profile } alt="Profile Picture" className="w-32 h-32 rounded-full" />
                        </div>
                        <div>
                            <div className="flex items-center mb-2">
                                <h2 className="text-3xl font-bold mr-4">sr.aman24</h2>
                                {/*<button className="bg-blue-500 text-white px-4 py-1 rounded">Follow</button>*/}
                            </div>
                            <div className="flex space-x-4 mb-2">
                                <div><strong>123</strong> posts</div>
                                <div><strong>456k</strong> followers</div>
                                <div><strong>789</strong> following</div>
                            </div>
                            <div className="text-gray-700">
                                <p><strong>Saram Aman</strong></p>
                                <p>Bio goes here. This is a short description about the user.</p>
                            </div>
                        </div>
                    </div>
                    {/*<div className="flex space-x-4 mb-4 px-8">
                        <div className="story">
                            <img src={ highlights } alt="Story 1" className="w-full h-full rounded-full" />
                        </div>
                        <div className="story">
                            <img src={ highlights } alt="Story 2" className="w-full h-full rounded-full" />
                        </div>
                        <div className="story">
                            <img src={ highlights } alt="Story 3" className="w-full h-full rounded-full" />
                        </div>
                    </div>*/}

                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <img src={ post1 } alt="Post 1" className="w-full h-96 object-cover" />
                        </div>
                        <div>
                            <img src={ post2 } alt="Post 2" className="w-full h-96 object-cover" />
                        </div>
                        <div>
                            <img src={ post3 } alt="Post 3" className="w-full h-96 object-cover" />
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}

export default User;