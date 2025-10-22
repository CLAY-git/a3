config.eventcfg={
    revokeOrder:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_sales_order__fyj_order_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_sales_order__fyj_auditing');
        if(auditing!='3'){
            JxHint.alert(jx.project.notcheck);//该单据未审核，不能执行
            return ;
        }
        var hdcall = function(){
            var endcall = function(data) {
                record.set("fyj_sales_order__fyj_auditing", "0");
                record.commit();
                self.form.loadRecord(record);
                self.initForm();
            };
            //发送请求
            var params = 'funid=fyj_sales_order&eventcode=revokeOrder&keyid='+keyid;
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint,jx.project.checktip, function(btn) {//确定撤回当前记录吗
            if (btn == 'yes') hdcall();
        });   
	},
    createProductOut:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_sales_order__fyj_order_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_sales_order__fyj_auditing');
        if(auditing!='1' && auditing!='3'){
			JxHint.alert(jx.project.tip111);//单据未提交或未审核，不能执行
			return ;
		}
		var state = form.get('fyj_sales_order__fyj_sales_state');
		if (state == '2') {
			JxHint.alert(jx.project.tip38); //已完成的不允许生成销售出库单
			return false;
		}
		if (state == '3') {
			JxHint.alert(jx.project.tip39); //已取消的不允许生成销售出库单
			return false;
		}
		var endcall = function(data) {
			self.form.loadRecord(record);
			self.initForm();
			
            var in_where_sql = data.in_where_sql;
            //有生成入库单,打开入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_product_out';
                var pageParam = {
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
		};
		//发送请求
		var params = 'funid=fyj_sales_order&eventcode=createProductOut&keyid='+keyid;
		Request.postRequest(params, endcall);
	},
	createSalesBack:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_sales_order__fyj_order_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_sales_order__fyj_auditing');
        if(auditing!='1' && auditing!='3'){
			JxHint.alert(jx.project.tip111);//单据未提交或未审核，不能执行
			return ;
		}
		var state = form.get('fyj_sales_order__fyj_sales_state');
		if (state == '3') {
			JxHint.alert(jx.project.tip40); //已取消的不允许生成销售退货单
			return false;
		}
		var endcall = function(data) {
			self.form.loadRecord(record);
			self.initForm();
			
            var in_where_sql = data.in_where_sql;
            //有生成入库单,打开入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_sales_back';
                var pageParam = {
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
		};
		//发送请求
		var params = 'funid=fyj_sales_order&eventcode=createSalesBack&keyid='+keyid;
		Request.postRequest(params, endcall);
	},
	createSalesInvoice:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_sales_order__fyj_order_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_sales_order__fyj_auditing');
        if(auditing!='1' && auditing!='3'){
			JxHint.alert(jx.project.tip111);//单据未提交或未审核，不能执行
			return ;
		}
		var state = form.get('fyj_sales_order__fyj_sales_state');
		if (state == '3') {
			JxHint.alert(jx.project.tip191); //订单已取消，不能执行
			return false;
		}
		var endcall = function(data) {
			self.form.loadRecord(record);
			self.initForm();
			
            var where_sql = data.where_sql;
            //有生成入库单,打开入库单页面
            if (where_sql && where_sql != '') {
                var nodeId = 'fyj_sales_order_invoice';
                var pageParam = {
                    whereSql: where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
		};
		//发送请求
		var params = 'funid=fyj_sales_order&eventcode=createSalesInvoice&keyid='+keyid;
		Request.postRequest(params, endcall);
	}
}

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