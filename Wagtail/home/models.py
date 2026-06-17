from django.db import models
from wagtail.models import Page
from wagtail.fields import RichTextField
from wagtail.admin.panels import FieldPanel
from wagtail.images.models import Image


# Page d'accueil (déjà existante)
class HomePage(Page):
    description = RichTextField(blank=True)

    content_panels = Page.content_panels + [
        FieldPanel('description'),
    ]


# Page liste du blog
class BlogIndexPage(Page):
    intro = RichTextField(blank=True)

    content_panels = Page.content_panels + [
        FieldPanel('intro'),
    ]

    def get_context(self, request):
        context = super().get_context(request)
        # Récupère tous les articles publiés, du plus récent au plus ancien
        context['articles'] = BlogPage.objects.live().order_by('-first_published_at')
        return context


# Page d'un article
class BlogPage(Page):
    date = models.DateField("Date de publication")
    intro = models.CharField(max_length=250)
    corps = RichTextField()
    image = models.ForeignKey(
        'wagtailimages.Image',
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name='+'
    )

    content_panels = Page.content_panels + [
        FieldPanel('date'),
        FieldPanel('intro'),
        FieldPanel('corps'),
        FieldPanel('image'),
    ]