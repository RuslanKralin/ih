import { ReactNode } from 'react'
import { Box, IconButton, Modal as MUiModal, Paper, Typography } from '@mui/material'
import { IoCloseSharp } from 'react-icons/io5'

interface Props {
  open: boolean
  handleClose: () => void
  children: ReactNode
  closable?: boolean
  title?: string
  footer?: ReactNode
}

function Modal({ open, handleClose, children, closable = true, title = '', footer }: Props) {
  return (
    <MUiModal
      open={open}
      onClose={() => {
        if (closable) {
          handleClose()
        }
      }}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          bgcolor: 'background.paper',
          boxShadow: 24,
          minWidth: 300,
          maxWidth: '90vw',
          maxHeight: '90vh',
          overflow: 'auto',
          width: 'auto',
          borderRadius: 2
        }}
      >
        {title && (
          <Paper
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: 'background.default',
              position: 'relative',
              p: 1,
              borderRadius: 2,
              borderEndEndRadius: 0,
              borderEndStartRadius: 0
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'row' }}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Typography variant="h4" color="text.secondary" sx={{ p: 3, ml: 2 }}>
                  {title}
                </Typography>
              </Box>
              <IconButton
                aria-label="close"
                onClick={handleClose}
                sx={{
                  position: 'absolute',
                  right: 8,
                  top: 8,
                  color: 'text.secondary',
                  fontSize: '16px',
                  p: 0.25,
                  backgroundColor: 'lightgray'
                }}
              >
                <IoCloseSharp size={26} />
              </IconButton>
            </Box>
          </Paper>
        )}

        {children}

        {footer && (
          <Paper
            sx={{
              display: 'flex',
              justifyContent: 'center',
              p: 2,
              borderRadius: 2,
              borderTopLeftRadius: 0,
              borderTopRightRadius: 0,
              backgroundColor: 'background.default'
            }}
          >
            {footer}
          </Paper>
        )}
      </Box>
    </MUiModal>
  )
}

export default Modal
