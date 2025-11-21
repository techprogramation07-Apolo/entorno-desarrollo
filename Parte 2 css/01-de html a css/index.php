<?php
$title = "Creamos Experiencias Digitales que Conectan";
$description = "Experiencias digitales, Mundo digital, Aprende habilidades digitales, Avanza en el mundo digital";
$p = "En <strong> Agencia Nova </strong> combinamos diseño, estrategia y tecnología para construir marcas con propósito.";
include '_partials/header.php';
?>
<h1></h1>
    <section class="hero">
      <div class="container">
        <h1><?php echo $title; ?></h1>
        <p><?php echo $p; ?></p>
      </div>
    </section>

    <section class="servicios">
      <div class="container">
        <h2>Nuestros servicios</h2>
        <div class="grid">
          <article class="card">
            <h3>Diseño web</h3>
            <p>Interfaces modernas y adaptativas centradas en la experiencia de usuario.</p>
          </article>
          <article class="card">
            <h3>Branding</h3>
            <p>Identidades visuales coherentes que comunican el valor de tu marca.</p>
          </article>
          <article class="card">
            <h3>Estrategia digital</h3>
            <p>Planificación y análisis para impulsar tu presencia en entornos digitales.</p>
          </article>
        </div>
      </div>
    </section>
<?php
include '_partials/footer.php';
?>
</body>
</html>