import React from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@nextui-org/button'
import { Input } from '@nextui-org/input'


const CancelMembership = () => {
  return (
    <>
      <div className="mt-8">
        <Card className="relative shadow-lg flex-1">
          <CardHeader>
            <h2 className="text-red-700 capitalize text-2xl">Cancel Membership</h2>
          </CardHeader>
          <CardContent className="flex flex-col items-start">
            <p className="text-lg text-slate-900">
              Are you sure to cancel your current membership? You will loose all the premium features.
            </p>
            <div className="flex sm:flex-row flex-col gap-2 mt-2 sm:items-center w-full">
              <div className="min-w-[250px]">
                <Input label='Type "I confirm to cancel"' variant="bordered" />
              </div>
              <Button color="danger" onClick={()=>{}}>
                Cancel Membership
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}

export default CancelMembership
