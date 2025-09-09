import { useEffect, useMemo } from 'react'
import { observer } from 'mobx-react-lite'
import { Box } from '@mui/material'
import { ListItemButton, ListItemIcon, ListItemText, Typography } from '@mui/material'

import { Link, useLocation, useNavigate } from 'react-router-dom'
import { SiGoogleanalytics } from 'react-icons/si'
import { IoPerson } from 'react-icons/io5'
import { SlEarphonesAlt } from 'react-icons/sl'
import { LuCalendarRange } from 'react-icons/lu'
import { MdDashboard } from 'react-icons/md'
import { TbDoorExit, TbFileReport } from 'react-icons/tb'
import { GoFileDirectory } from 'react-icons/go'
import { GrSchedule } from 'react-icons/gr'

import { RootStore } from 'stores'
import { ROUTES } from 'shared/consts'
import logo from 'shared/assets/icons/Logo.svg'

import style from './Styles.module.scss'

interface Props {
  isBurgerMenuOpen: boolean
  setIsBurgerMenuOpen: React.Dispatch<React.SetStateAction<boolean>>
}

function NavBar({ isBurgerMenuOpen, setIsBurgerMenuOpen }: Props) {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    setIsBurgerMenuOpen(false)
  }, [pathname])

  const listItem = useMemo(
    () => [
      {
        icon: <SiGoogleanalytics />,
        title: 'Главная',
        link: ROUTES.DEFAULT,
        access: true
      },
      {
        icon: <IoPerson />,
        title: 'Преподаватели',
        link: ROUTES.TEACHERS,
        access: RootStore.permissions.getTeachers
      },
      {
        icon: <SlEarphonesAlt />,
        title: 'Студенты',
        link: ROUTES.STUDENTS,
        access: RootStore.permissions.getStudents
      },
      {
        icon: <LuCalendarRange />,
        title: 'Семестры',
        link: ROUTES.SEMESTERS,
        access: RootStore.permissions.getSemesters
      },
      {
        icon: <GrSchedule />,
        title: 'Расписание',
        link: ROUTES.SCHEDULE,
        access: RootStore.permissions.getSchedule
      },
      {
        icon: <MdDashboard />,
        title: 'Журналы',
        link: ROUTES.GRADEBOOKS,
        access: RootStore.permissions.getGradebooks
      },
      {
        icon: <TbFileReport />,
        title: 'Роли',
        link: ROUTES.ROLE_MANAGEMENT,
        access: RootStore.permissions.getRoleManagment
      },
      {
        icon: <GoFileDirectory />,
        title: 'Справочник',
        link: ROUTES.DIRECTORY,
        access: RootStore.permissions.getDirectory
      },
      {
        icon: <TbDoorExit />,
        title: 'Выйти',
        link: '',
        onClick: () => RootStore.authorization.unauthorize(),
        access: true
      }
    ],
    [RootStore.authorization.userRole]
  )

  return (
    <Box
      sx={{
        background: ({ palette }) => palette.primary.dark,
        height: '100%',
        overflowY: 'hidden',
        position: 'fixed',
        zIndex: 11,
        transition: 'all 0.3s',

        transform: isBurgerMenuOpen ? 'translateX(0%)' : 'translateX(-100%)'
      }}
    >
      <img
        onClick={() => {
          navigate(ROUTES.DEFAULT)
          setIsBurgerMenuOpen(false)
        }}
        src={logo}
        className={`${style.logo} logo`}
        alt="Logo"
      />
      <Box sx={{ margin: '20px' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {listItem.map((item, index) => (
            <ListItemButton
              onClick={() => {
                item.onClick && item.onClick()
              }}
              component={Link}
              to={item.link}
              key={item.title}
              sx={{
                display: item.access ? 'flex' : 'none',
                py: 0.6,
                px: 1,
                borderRadius: '10px',
                bgcolor: item.link === pathname ? ({ palette }) => palette.primary.main : 'inherit',
                ':hover': {
                  bgcolor: ({ palette }) => palette.secondary.dark,
                  '& .item-text': {
                    color: '#fff!important'
                  }
                }
              }}
              selected={item.link === pathname}
            >
              <ListItemIcon
                sx={{
                  color: item.link === pathname ? '#fff' : 'rgb(160, 174, 192)',
                  fontSize: 20
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText>
                <Typography
                  className="item-text"
                  sx={{
                    fontSize: '0.875',
                    fontWeight: '600',
                    color: item.link === pathname ? '#fff' : ({ palette }) => palette.text.disabled,
                    ':hover': {
                      color: '#fff!important'
                    }
                  }}
                >
                  {item.title}
                </Typography>
              </ListItemText>
            </ListItemButton>
          ))}
        </Box>
      </Box>
    </Box>
  )
}

export default observer(NavBar)
