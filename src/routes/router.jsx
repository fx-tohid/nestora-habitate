import React, { Component } from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../layouts/Root';
import Home from '../pages/Home';
import EstateDetails from '../pages/EstateDetails';
import Services from '../pages/Services';
import Register from '../pages/Register';
import Login from '../pages/Login';
import Loading from '../components/Loading';

const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children: [
            {
                index: true,
                Component: Home,
            },
            {
                path: '/services',
                Component: Services,
                loader: () => fetch('/estatesData.json'),
                HydrateFallback: Loading,
            },
            {
                path: '/services/:id',
                Component: EstateDetails,
                loader: () => fetch('/estatesData.json'),
                HydrateFallback: Loading,
            },
            {
                path: '/register',
                Component: Register,
            },
            {
                path: '/login',
                Component: Login,
            }
        ]
    }
])

export default router;