import { useParams } from 'react-router-dom'
import { observer } from 'mobx-react-lite'
import { Box, Button, Typography, Divider, Paper } from '@mui/material'
import { FaRegEdit } from 'react-icons/fa'
import { MdDeleteForever } from 'react-icons/md'

import { HomeWork as HomeWorkT } from 'shared/types'
import { HomeWorksModel } from 'pages/Gradebook/model'
import { formatDateFromSeconds } from 'shared/helpers'
import { HomeWorkFiles } from '../HomeWorkFiles'

interface Props {
  homeWork: HomeWorkT
}

function HomeWork({ homeWork }: Props) {
  const { id } = useParams()

  return (
    <Paper
      elevation={8}
      sx={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        p: 2,
        gap: 2
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography variant="h4" sx={{ width: '12rem' }}>
            {/* TODO: исправить */}
            {homeWork.date && formatDateFromSeconds(+homeWork.date)}
          </Typography>
          <Divider
            orientation="vertical"
            flexItem
            sx={{
              mx: 2
            }}
          />
          <Typography>{homeWork.information}</Typography>
        </Box>

        <Box sx={{ display: 'flex', alignSelf: 'flex-end' }}>
          <Button
            onClick={() => HomeWorksModel.toggleEditHomeWork(homeWork.id)}
            type="button"
            sx={{
              height: 'fit-content'
            }}
          >
            <FaRegEdit size={26} />
          </Button>
          <Button
            onClick={async () => {
              await HomeWorksModel.delete(homeWork.id)
              await HomeWorksModel.getListHomeWork(Number(id))
            }}
          >
            <MdDeleteForever size={26} color="#922E2E" />
          </Button>
        </Box>
      </Box>

      {homeWork.files && homeWork.files.length > 0 && (
        <HomeWorkFiles files={homeWork.files} homeWorkId={homeWork.id} editable={true} />
      )}
    </Paper>
  )
}

export default observer(HomeWork)
