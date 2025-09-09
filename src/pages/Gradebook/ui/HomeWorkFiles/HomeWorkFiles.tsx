import { observer } from 'mobx-react-lite'
import { Box, Chip, Link } from '@mui/material'
import { FiDownload, FiX } from 'react-icons/fi'

import { HomeWorkFile } from 'shared/types'
import { HomeWorksModel } from 'pages/Gradebook/model'
import { useParams } from 'react-router-dom'

interface HomeWorkFilesProps {
  files: HomeWorkFile[]
  homeWorkId: number
  editable?: boolean
}

function HomeWorkFiles({ files, homeWorkId, editable = false }: HomeWorkFilesProps) {
  const { id } = useParams()

  if (!files || files.length === 0) {
    return null
  }

  const handleRemoveFile = async (fileId: number, gradebookId: number) => {
    if (fileId) {
      await HomeWorksModel.deleteFile(fileId, gradebookId)
    }
  }

  return (
    <Box sx={{ mt: 2 }}>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {files.map((file) => (
          <Chip
            key={file.id}
            label={file.filename}
            onDelete={(e) => {
              e.preventDefault()
              handleRemoveFile(file.id, Number(id))
            }}
            deleteIcon={<FiX />}
            icon={<FiDownload />}
            component={Link}
            href={file.file}
            target="_blank"
            rel="noopener noreferrer"
            clickable
            variant="outlined"
          />
        ))}
      </Box>
    </Box>
  )
}

export default observer(HomeWorkFiles)
