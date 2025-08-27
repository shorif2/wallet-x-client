import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  const handleSubmit = () => {
    // Handle form submission here
    console.log("Form submitted");
  };

  return (
    <section className="py-6 bg-background">
      <div className="grid max-w-6xl grid-cols-1 px-6 mx-auto lg:px-8 md:grid-cols-2 md:gap-8">
        {/* Contact Information */}
        <div className="py-6 md:py-0">
          <h1 className="text-4xl font-bold mb-2">Get in touch</h1>
          <p className="text-muted-foreground mb-6">
            Fill in the form to start a conversation
          </p>

          <div className="space-y-4">
            <div className="flex items-center">
              <MapPin className="w-5 h-5 mr-4 text-muted-foreground" />
              <span>Fake address, 9999 City</span>
            </div>
            <div className="flex items-center">
              <Phone className="w-5 h-5 mr-4 text-muted-foreground" />
              <span>123456789</span>
            </div>
            <div className="flex items-center">
              <Mail className="w-5 h-5 mr-4 text-muted-foreground" />
              <span>contact@business.com</span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <Card className="md:mt-0 mt-6">
          <CardContent className="p-6">
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="fullname">Full name</Label>
                <Input id="fullname" type="text" placeholder="Leroy Jenkins" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="leroy@jenkins.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  rows={3}
                  placeholder="Your message here..."
                />
              </div>

              <Button onClick={handleSubmit} className="w-full md:w-auto">
                Submit
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
