config.initpage = function(formNode){
	
	var myForm = formNode.page.getForm();
	var event = formNode.event;
  	
    event.on('aftercreate', function(formNode) {
        var myform = event.form;
		var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
	    self.refreshForm();
        var grid = myform.myGrid;
 		grid.getStore().reload();
    });
    
    event.on('aftersave', function(formNode) {
        var myform = event.form;
		var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
	    self.refreshForm();
        var grid = myform.myGrid;
 		grid.getStore().reload();
    });
    
    event.on('afteraudit', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        var grid = myform.myGrid;
        grid.getStore().reload();
        self.refreshForm();
    });
};
