import { GradebookModel } from 'pages/Gradebook/model'
import { Schedule } from 'shared/types'

export interface Column {
  id: string
  label: string | null
  align?: 'right'
  isVertical?: boolean
}

export const columns: Column[] = [
  {
    id: 'name',
    label: GradebookModel.getScheduleString(),
    align: 'right',
    isVertical: false
  },

  {
    id: 'W1.1',
    label: '27/10',
    isVertical: true
  },
  {
    id: 'W1.2',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W1.3',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W1.4',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W2.1',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W2.2',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W2.3',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W2.4',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W3.1',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W3.2',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W3.3',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W3.4',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W4.1',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W4.2',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W4.3',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W4.4',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W5.1',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W5.2',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W5.3',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W5.4',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W6.1',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W6.2',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W6.3',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W6.4',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W7.1',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W7.2',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W7.3',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W7.4',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W8.1',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W8.2',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W8.3',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W8.4',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W9.1',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W9.2',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W9.3',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W9.4',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W10.1',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W10.2',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W10.3',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W10.4',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W11.1',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W11.2',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W11.3',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W11.4',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W12.1',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W12.2',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W12.3',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W12.4',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W13.1',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W13.2',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W13.3',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W13.4',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W14.1',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W14.2',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W14.3',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'W14.4',
    label: 'w',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'TestPerc',
    label: '%',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'TestS',
    label: 'S',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'TestW',
    label: 'W',
    // minWidth: 170,
    align: 'right'
  },
  {
    id: 'TestNextLev',
    label: 'Next level/ certif',
    // minWidth: 170,
    align: 'right'
  }
]

export const firstLineTableHead = [
  'Week 1',
  'Week 2',
  'Week 3',
  'Week 4',
  'Week 5',
  'Week 6',
  'Week 7',
  'Week 8',
  'Week 9',
  'Week 10',
  'Week 11',
  'Week 12',
  'Week 13',
  'Week 14',
  'Test'
]
