import React from "react";
import {
  Sidebar,
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "../../ui/sidebar";
import { Link as WaspRouterLink, routes } from 'wasp/client/router';
import { useAuth } from 'wasp/client/auth';
import logo from '../../static/logo.webp';
import LanguageSwitcher from "./LanguageSwitcher";
import { BiLogIn } from 'react-icons/bi';
import { useTranslation } from 'react-i18next';
import NavUser from "./NavUser";
import { LayoutDashboard, FileQuestion, Languages, FolderOpen, Plus } from 'lucide-react';

const NavLogo = () => <img className='h-10 w-auto' src={logo} alt='EQ Management' />;

const SidebarContentComponent = () => {
  const { t } = useTranslation();
  const { state } = useSidebar();
  const isCollapsed = state === 'collapsed';
  
  const navigationItems = [
    { name: t('SideBar.EQManagementDashboard'), to: routes.DashboardRoute.to, icon: <LayoutDashboard size={20} /> },
    { name: t('SideBar.FAQ'), to: routes.FAQRoute.to, icon: <FileQuestion size={20} /> },
    { name: t('SideBar.Translator'), to: routes.TranslatorRoute.to, icon: <Languages size={20} /> },
    { name: t('SideBar.EQFileManagementPage'), to: routes.EQRoute.to, icon: <FolderOpen size={20} /> },
    { name: t('SideBar.EQCreationPage'), to: routes.CreateEQRoute.to, icon: <Plus size={20} /> },
  ];
  const { data: user, isLoading: isUserLoading } = useAuth();

  return (
    <>
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center justify-between px-4 py-3 group-data-[collapsible=icon]:px-2 group-data-[collapsible=icon]:justify-center">
          <WaspRouterLink
            to={routes.DashboardRoute.to}
            className='flex items-center text-gray-900 duration-300 ease-in-out hover:text-yellow-500 dark:text-white'
          >
            <NavLogo />
          </WaspRouterLink>
          <SidebarTrigger className="h-8 w-8" />
        </div>
      </SidebarHeader>
      
      <SidebarContent className="px-2 py-4">
        <SidebarMenu className="space-y-1">
          {navigationItems.map((item) => (
            <SidebarMenuItem key={item.name}>
              <WaspRouterLink to={item.to} className="w-full">
                <SidebarMenuButton 
                  size="lg"
                  className="w-full justify-start group-data-[collapsible=icon]:justify-center"
                  tooltip={isCollapsed ? item.name : undefined}
                >
                  {item.icon}
                  <span className="group-data-[collapsible=icon]:hidden">{item.name}</span>
                </SidebarMenuButton>
              </WaspRouterLink>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      
      <SidebarFooter className="border-t border-sidebar-border mt-auto">
        <div className="flex flex-col gap-2 p-2">
          <LanguageSwitcher collapsed={isCollapsed} />
          {isUserLoading ? null : !user ? (
            <WaspRouterLink to={routes.LoginRoute.to}>
              <SidebarMenuButton 
                size="lg"
                className="w-full justify-start"
                tooltip={isCollapsed ? t('SideBar.LogIn') : undefined}
              >
                <BiLogIn size={20} />
                <span className="group-data-[collapsible=icon]:hidden">{t('SideBar.LogIn')}</span>
              </SidebarMenuButton>
            </WaspRouterLink>
          ) : (
            <NavUser user={user} />
          )}
        </div>
      </SidebarFooter>
    </>
  );
};

const DefaultLayout = (Component: React.ComponentType<any>) => {
  return function DefaultLayout(props: any) {
    return (
      <SidebarProvider>
        <Sidebar collapsible='icon' className="border-r border-sidebar-border">
          <SidebarContentComponent />
        </Sidebar>
        <SidebarInset className="flex-1">
          <Component {...props} />
        </SidebarInset>
      </SidebarProvider>
    );
  };
};

export default DefaultLayout;
