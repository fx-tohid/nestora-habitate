import React, { Component } from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../layouts/Root';
import Home from '../pages/Home';
import EstateDetails from '../pages/EstateDetails';
import Services from '../pages/Services';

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
                loader: ()=> fetch('/estatesData.json')
            },
            {
                path: '/services/:id',
                Component: EstateDetails,
            }
        ]
    }
])

export default router;