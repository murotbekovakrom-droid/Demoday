import React, { useState } from "react";
import {
  IconButton,
  Typography,
  List,
  ListItem,
  ListItemPrefix,
  Card,
} from "@material-tailwind/react";
import {
  MoonIcon,
  SunIcon,
  InboxIcon,
  PlusIcon,
  PresentationChartBarIcon,
  Bars3Icon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";

export function Sidebar() {
  const [dark, setDark] = useState(false);
  const [openSidebar, setOpenSidebar] = useState(false);

  const toggleDark = () => {
    setDark(!dark);
    document.documentElement.classList.toggle("dark");
  };

  const toggleSidebar = () => setOpenSidebar(!openSidebar);

  return (
    <Card
      className={`bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 w-64 h-screen p-4 flex flex-col transition-colors duration-300`}
    >
      {/* Top section with Contacts, Dark mode and menu */}
      <div className="flex items-center justify-between mb-4">
        {!openSidebar ? (
          <IconButton
            variant="text"
            className="text-gray-700 dark:text-gray-200"
            onClick={toggleSidebar}
          >
            <Bars3Icon className="h-6 w-6" />
          </IconButton>
        ) : (
          <div className="flex flex-col w-full">
            <div className="flex items-center justify-between mb-4">
              <Typography className="font-bold text-xl text-indigo-600 dark:text-indigo-400">
                Contacts
              </Typography>
              <IconButton
                variant="text"
                className="text-gray-700 dark:text-gray-200"
                onClick={toggleDark}
              >
                {dark ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
              </IconButton>
            </div>

            {/* Menu buttons right under Contacts */}
            <List className="flex flex-col gap-2">
              <Link to="/dashboard">
                <ListItem className="h-12 rounded-md px-3 py-3 hover:bg-indigo-100 dark:hover:bg-gray-700 flex items-center gap-3">
                  <ListItemPrefix>
                    <PresentationChartBarIcon className="h-5 w-5" />
                  </ListItemPrefix>
                  Dashboard
                </ListItem>
              </Link>

              <Link to="/addcontact">
                <ListItem className="h-12 rounded-md px-3 py-3 hover:bg-indigo-100 dark:hover:bg-gray-700 flex items-center gap-3">
                  <ListItemPrefix>
                    <PlusIcon className="h-5 w-5" />
                  </ListItemPrefix>
                  +Add Contact
                </ListItem>
              </Link>

              <Link to="/inbox">
                <ListItem className="h-12 rounded-md px-3 py-3 hover:bg-indigo-100 dark:hover:bg-gray-700 flex items-center gap-3">
                  <ListItemPrefix>
                    <InboxIcon className="h-5 w-5" />
                  </ListItemPrefix>
                  Inbox
                </ListItem>
              </Link>
            </List>
          </div>
        )}
      </div>
    </Card>
  );
}