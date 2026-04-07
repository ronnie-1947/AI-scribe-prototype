import { Card, CardContent} from '@/components/ui/card'
import { Button } from '@nextui-org/button'
import { IconCheck, IconClose } from '@/components/ui/icons'

interface Props {
  subscription: boolean
}

const MembershipCard = ({subscription}: Props) => {
  return (
    <>
      <Card className="relative shadow-lg flex-1">
        <CardContent className="flex flex-col items-start p-3 md:p-5">
          <h4 className="font-heading text-2xl font-semibold text-foreground">Free</h4>
          <div className="mt-2">
            <span className="font-heading text-5xl font-semibold">$0</span>
          </div>
          <ul className="space-y-2 mt-3">
            <li className="flex items-center gap-2">
              <IconCheck className="text-primary" />
              <span className="text-sm text-muted-foreground">25 consultations</span>
            </li>
            <li className="flex items-center gap-2">
              <IconClose className="text-primary" />
              <span className="text-sm text-muted-foreground">Custom templates</span>
            </li>
            <li className="flex items-center gap-2">
              <IconClose className="text-primary" />
              <span className="text-sm text-muted-foreground">Multilinguial</span>
            </li>
            <li className="flex items-center gap-2">
              <IconClose className="text-primary" />
              <span className="text-sm text-muted-foreground">Priority support</span>
            </li>
          </ul>
          {!subscription && (
            <Button size="lg" variant="solid" color="secondary" disabled className="mt-4 w-full">
              Current membership
            </Button>
          )}
        </CardContent>
      </Card>
      <Card className="relative shadow-lg flex-1">
        <CardContent className="flex flex-col items-start p-3 md:p-5">
          <h4 className="font-heading text-2xl font-semibold text-foreground">Standard</h4>
          <div className="mt-2">
            <span className="font-heading text-5xl font-semibold">$35</span>
          </div>
          <ul className="space-y-2 mt-3">
            <li className="flex items-center gap-2">
              <IconCheck className="text-primary" />
              <span className="text-sm text-muted-foreground">Unlimited consultations</span>
            </li>
            <li className="flex items-center gap-2">
              <IconCheck className="text-primary" />
              <span className="text-sm text-muted-foreground">Custom templates</span>
            </li>
            <li className="flex items-center gap-2">
              <IconCheck className="text-primary" />
              <span className="text-sm text-muted-foreground">Multilinguial</span>
            </li>
            <li className="flex items-center gap-2">
              <IconCheck className="text-primary" />
              <span className="text-sm text-muted-foreground">Priority support</span>
            </li>
          </ul>
          {!subscription ? (
            <Button size="lg" color="primary" className="mt-4 w-full">
              Upgrade
            </Button>
          ) : (
            <Button size="lg" color="secondary" disabled className="mt-4 w-full">
              Current membership
            </Button>
          )}
        </CardContent>
      </Card>
    </>
  )
}

export default MembershipCard
