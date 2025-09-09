import { observer } from 'mobx-react-lite'
import { useEffect } from 'react'
import { Box, Button, Chip, Paper, Typography } from '@mui/material'
import { useParams } from 'react-router-dom'

import { Fallback, Modal } from 'shared/ui'
import { ROUTES } from 'shared/consts'
import { HomeWork as HomeWorkT, HomeWorkBase } from 'shared/types'
import { HomeWork } from 'pages/Gradebook/ui/HomeWork'
import { PageHeader } from 'widgets'
import { GradebookTable } from 'entities/Gradebook'

import { GradebookModel, HomeWorksModel } from './model'
import { CreateHomeWorkForm, EditHomeWorkForm } from './ui'

const table_notations = [
  { id: 1, value: '/', description: '- был на занятии' },
  { id: 2, value: 'z/', description: '- подключался на занятие через Zoom' },
  { id: 3, value: '+/', description: '- был на занятии и сделал домашнее задание' },
  { id: 4, value: '-/', description: '- был на занятии и не сделал домашнее задание' },
  { id: 5, value: '/L', description: '-опоздал на занятие' },
  { id: 6, value: '0 ', description: '– отсутствовал на занятии' }
]

const EditButtons = observer(() => {
  if (GradebookModel.isEdit) {
    return (
      <Button
        onClick={() => GradebookModel.saveEdit()}
        type="submit"
        sx={{
          height: 'fit-content'
        }}
        variant="contained"
        color="secondary"
      >
        Сохранить изменения
      </Button>
    )
  }

  return (
    <Button
      onClick={() => {
        GradebookModel.toggleEdit()
      }}
      type="button"
      sx={{
        height: 'fit-content'
      }}
      variant="contained"
    >
      Редактировать журнал
    </Button>
  )
})

function Gradebook() {
  const { id } = useParams()

  useEffect(() => {
    GradebookModel.get(Number(id))
    HomeWorksModel.getListHomeWork(Number(id))
  }, [])

  if (GradebookModel.loading.has) {
    return <Fallback />
  }

  return (
    <>
      <PageHeader
        pageName={`Журнал ${GradebookModel.semester?.name} `}
        breadcrumbs={[{ text: 'Главная страница', to: ROUTES.DEFAULT }]}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', pt: '2rem', gap: '2rem' }}>
          <EditButtons />

          <Button
            onClick={() => window.print()}
            sx={{ height: 'fit-content' }}
            variant="contained"
            color="primary"
          >
            Печать
          </Button>
        </Box>
      </PageHeader>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Paper elevation={8} sx={{ borderRadius: '5px' }}>
            <Typography
              sx={{
                borderRadius: '5px',
                p: '0.5rem',
                color: ({ palette }) => palette.primary.contrastText,
                backgroundColor: ({ palette }) => palette.primary.main
              }}
            >
              Teacher:{' '}
              {`${GradebookModel.semester?.lecture1?.surname_en || 'Unknown'} ${
                GradebookModel.semester?.lecture1?.name_en || 'Unknown'
              } / ${GradebookModel.semester?.lecture2?.surname_en || 'Unknown'} ${
                GradebookModel.semester?.lecture2?.name_en || 'Unknown'
              }`}
            </Typography>
          </Paper>
          <Paper elevation={8} sx={{ borderRadius: '5px' }}>
            <Typography
              sx={{
                borderRadius: '5px',
                p: '0.5rem',
                color: ({ palette }) => palette.primary.contrastText,
                backgroundColor: ({ palette }) => palette.primary.main
              }}
            >
              Books: New Headway Intermediate (5th edition)
            </Typography>
          </Paper>

          <Paper elevation={8} sx={{ borderRadius: '5px' }}>
            <Typography
              sx={{
                borderRadius: '5px',
                p: '0.5rem',
                color: ({ palette }) => palette.primary.contrastText,
                backgroundColor: ({ palette }) => palette.primary.main
              }}
            >
              Zoom Link: {`${GradebookModel.semester?.link}`}
            </Typography>
          </Paper>
        </Box>
        <Box>
          <GradebookTable />
        </Box>
        <Box>
          <Paper
            elevation={8}
            sx={{
              width: 'fit-content',
              display: 'flex',
              gap: '0.5rem',
              padding: '1rem',
              flexWrap: 'wrap'
            }}
          >
            {table_notations.map((i) => (
              <Chip
                key={i.id}
                label={
                  <span style={{ display: 'flex', alignItems: 'center' }}>
                    <span style={{ fontSize: '1.3em', color: '#003A78' }}>{i.value}</span>
                    {i.description}
                  </span>
                }
                variant="outlined"
                size="medium"
                color="info"
                style={{ fontWeight: 'bold' }}
              />
            ))}
          </Paper>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h4" sx={{ color: ({ palette }) => palette.text.primary }}>
            Что сделано/что задано:
          </Typography>
          <Button
            onClick={() => GradebookModel.toggleShowModalAddNewHomeWork()}
            sx={{ height: 'fit-content' }}
            variant="contained"
            color="primary"
          >
            Создать
          </Button>
        </Box>

        <Box>
          <Modal
            open={GradebookModel.isShowModalAddNewHomeWork}
            handleClose={() => GradebookModel.toggleShowModalAddNewHomeWork()}
            title="Создание"
            children={<CreateHomeWorkForm />}
          />
          <Modal
            open={HomeWorksModel.isEditHomeWork}
            handleClose={() => (HomeWorksModel.isEditHomeWork = !HomeWorksModel.isEditHomeWork)}
            title="Редактирование "
            children={<EditHomeWorkForm />}
          />
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {HomeWorksModel.homeWorks &&
            HomeWorksModel.homeWorks
              .filter(
                (homeWork): homeWork is HomeWorkT & { date: number } => homeWork.date !== null
              )
              .sort((a, b) => a.date - b.date)
              .map((homeWork) => <HomeWork key={homeWork.id} homeWork={homeWork} />)}
        </Box>
      </Box>
    </>
  )
}

export default observer(Gradebook)
