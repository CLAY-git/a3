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

config.eventcfg = {
	createEntrustIn:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_entrust_order__fyj_order_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_entrust_order__fyj_auditing');
        if(auditing!='1' && auditing!='3'){
			JxHint.alert(jx.project.tip111);//单据未提交或未审核，不能执行
			return ;
		}
		var state = form.get('fyj_entrust_order__fyj_entrust_state');
		if (state == '2') {
			JxHint.alert(jx.project.tip135); //已完成的不允许生成委外入库单
			return false;
		}
		if (state == '3') {
			JxHint.alert(jx.project.tip136); //已取消的不允许生成委外入库单
			return false;
		}
		var endcall = function(data) {
			self.form.loadRecord(record);
			self.initForm();
			
            var in_where_sql = data.in_where_sql;
            //有生成入库单,打开入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_entrust_in';
                var pageParam = {
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
		};
		//发送请求
		var params = 'funid=fyj_entrust_order&eventcode=createEntrustIn&keyid='+keyid;
		Request.postRequest(params, endcall);
	},
	createEntrustBack:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_entrust_order__fyj_order_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_entrust_order__fyj_auditing');
        if(auditing!='1' && auditing!='3'){
			JxHint.alert(jx.project.tip111);//单据未提交或未审核，不能执行
			return ;
		}
		var state = form.get('fyj_entrust_order__fyj_entrust_state');
		if (state == '3') {
			JxHint.alert(jx.project.tip137); //已取消的不允许生成委外退货单
			return false;
		}
		var endcall = function(data) {
			self.form.loadRecord(record);
			self.initForm();
			
            var in_where_sql = data.in_where_sql;
            //有生成入库单,打开入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_entrust_back';
                var pageParam = {
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
		};
		//发送请求
		var params = 'funid=fyj_entrust_order&eventcode=createEntrustBack&keyid='+keyid;
		Request.postRequest(params, endcall);
	},
    createEtMatOut:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_entrust_order__fyj_order_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_entrust_order__fyj_auditing');
        if(auditing!='1' && auditing!='3'){
			JxHint.alert(jx.project.tip111);//单据未提交或未审核，不能执行
			return ;
		}
		var state = form.get('fyj_entrust_order__fyj_out_state');
		if (state == '2') {
			JxHint.alert(jx.project.tip138); //已完成的不允许生成委外物料出库单
			return false;
		}
		if (state == '3') {
			JxHint.alert(jx.project.tip139); //已取消的不允许生成委外物料出库单
			return false;
		}
		var endcall = function(data) {
			self.form.loadRecord(record);
			self.initForm();
			
            var in_where_sql = data.in_where_sql;
            //有生成入库单,打开入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_entrust_mat_out';
                var pageParam = {
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
		};
		//发送请求
		var params = 'funid=fyj_entrust_order&eventcode=createEtMatOut&keyid='+keyid;
		Request.postRequest(params, endcall);
	},
	createEtMatBack:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_entrust_order__fyj_order_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_entrust_order__fyj_auditing');
        if(auditing!='1' && auditing!='3'){
			JxHint.alert(jx.project.tip111);//单据未提交或未审核，不能执行
			return ;
		}
		var state = form.get('fyj_entrust_order__fyj_out_state');
		if (state == '3') {
			JxHint.alert(jx.project.tip140); //已取消的不允许生成委外物料退货单
			return false;
		}
		var endcall = function(data) {
			self.form.loadRecord(record);
			self.initForm();
			
            var in_where_sql = data.in_where_sql;
            //有生成入库单,打开入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_entrust_mat_back';
                var pageParam = {
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
		};
		//发送请求
		var params = 'funid=fyj_entrust_order&eventcode=createEtMatBack&keyid='+keyid;
		Request.postRequest(params, endcall);
	}
}