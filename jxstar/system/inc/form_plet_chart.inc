config.initpage = function(formNode){
	var form = formNode.page.getForm();
	var fopt = form.findField('plet_chart__chart_option');
    
    //设置这个字段不做xss过滤
	fopt.isNotFilterXSS = true;
}