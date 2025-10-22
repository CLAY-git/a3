//用于添加各项目自定义的公用JS文件
//注意文件名路径的正确性，第二个参数表示是否每次都重新加载，一般是true
//添加方法如: JxUtil.loadJS('/eam/JxPm.js', true);
Ext.getBody().insertHtml('beforeEnd', '<link rel="stylesheet" type="text/css" href="custom.css" />');
Ext.apply(Jxstar.FormEvent.prototype, {
	refreshForm : function() { 
		var self = this;
		var pkvalue = self.form.get(self.define.pkcol);
		if (pkvalue == null || pkvalue.length == 0) return;
		var pk = self.define.pkcol.replace('__', '.');
		var whereSql = pk + ' = ?';

		var options = {
			where_sql: whereSql,
			where_type: 'string',
			where_value: pkvalue,
			callback: function(data) { 
				if (data.length == 0) {
					self.page.formNode.event.create();
				} else {
					var r = self.page.formNode.event.newRecord(data[0]);
					
					self.page.getForm().myRecord = r;
					self.page.getForm().loadRecord(r);
				}
			}
		};
		Jxstar.queryData(self.define.nodeid, options);
	},
	revokeOrder:function(data){
        var self = this;
		var form = this.form;
		var keyid = form.get(self.define.pkcol);
        var record = form.myRecord;
        var auditing = form.get(self.define.auditcol);
        if(auditing!='3'){
            JxHint.alert(jx.event.norevoke);
            return ;
        }
        var hdcall = function(){
            var endcall = function(data) {
                record.set(self.define.auditcol, "0");
                record.commit();
                self.form.loadRecord(record);
                self.initForm();
            };
            //发送请求
            var params = 'funid=' + self.define.nodeid + '&eventcode=revokeOrder&keyid='+keyid;
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint, jx.event.revokeyes, function(btn) {
            if (btn == 'yes') hdcall();
        });   
	}
});

//给GridEvent添加基础数据应用事件
Ext.apply(Jxstar.GridEvent.prototype, {
	/**
	* 审批完的单据撤回
	**/
	revokeOrder: function(){
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records)) return;
        var hdcall = function(){
            var endcall = function(data) {
                self.grid.getStore().reload();
            };
            //发送请求
            var params = 'funid=' + self.define.nodeid + '&eventcode=revokeOrder';
            for (var i = 0; i < records.length; i++) { 
                params += '&keyid='+records[i].get(self.define.pkcol); 
                var auditing = records[i].get(self.define.auditcol);
                if(auditing!='3'){
                    JxHint.alert(jx.event.norevoke);
                    return ;
                }
            }
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint, jx.event.revokeyes, function(btn) {
            if (btn == 'yes') hdcall();
        });      
    }
	
});

Ext.apply(JxUtil, {
	
	/**
	*打开货品库存流水账
	*fyj_store_id
	*/
	showStoreWater: function(store_id){
		//通过fyj_Store_id
		var where_sql="fyj_store_id=?";
     	var pageParams={
			where_sql: where_sql,
			where_value:store_id,
			where_type:'string'
		};
		//加载数据
		var hdcall = function(layout) {
			//显示数据
			JxUtil.delay(500, function(){
				var grid = layout.getComponent(0).getComponent(0);
				//设置外键值
				grid.fkValue = store_id;
				Jxstar.loadData(grid, pageParams);
			});
		};

		//显示数据
		var define = Jxstar.findNode('fyj_store_water');
		Jxstar.showData({
			filename: define.layout,
			title: define.nodetitle,
			width:1100,
			pagetype: 'subgrid',
			nodedefine: define,
			callback: hdcall
		});
	},
	
	/**
	*打开货品库存流水账
	*fyj_store_id
	*/
	showTotalWater: function(store_id){
		//通过fyj_Store_id
		var where_sql="fyj_total_store_water.fyj_store_id=?";
     	var pageParams={
			where_sql:where_sql,
			where_value:store_id,
			where_type:'string'
		};
		//加载数据
		var hdcall = function(layout) {
			//显示数据
			JxUtil.delay(500, function(){
				var grid = layout.getComponent(0).getComponent(0);
				//设置外键值
				grid.fkValue = store_id;
				Jxstar.loadData(grid, pageParams);
			});
		};

		//显示数据
		var define = Jxstar.findNode('fyj_total_store_water');
		Jxstar.showData({
			filename: define.layout,
			title: define.nodetitle,
			width:1100,
			pagetype: 'subgrid',
			nodedefine: define,
			callback: hdcall
		});
	},
	showOccupyList: function(fyj_product_id,fyj_list_type){
		//通过fyj_Store_id
		var where_sql="fyj_occupy_list.fyj_product_id = ? and fyj_list_type = ?";
     	var pageParams={
			where_sql:where_sql,
			where_value:fyj_product_id+';'+fyj_list_type,
			where_type:'string;string'
		};
		//加载数据
		var hdcall = function(layout) {
			//显示数据
			JxUtil.delay(500, function(){
				var grid = layout.getComponent(0).getComponent(0);
				//设置外键值
				grid.fkValue = fyj_product_id;
				Jxstar.loadData(grid, pageParams);
			});
		};

		//显示数据
		var define = Jxstar.findNode('fyj_occupy_list');
		Jxstar.showData({
			filename: define.layout,
			title: define.nodetitle,
			width:1100,
			pagetype: 'subgrid',
			nodedefine: define,
			callback: hdcall
		});
	},
	showAllOrder: function(type,main_id){
		//通过fyj_Store_id
		var where_sql="";
		var fun_id = "";
		if(type == '1'){
			where_sql = "fyj_pur_in.fyj_in_id = ?";
			fun_id = "fyj_pur_in";
		}else if(type == '2'){
			where_sql = "fyj_pur_back.fyj_back_id = ?";
			fun_id = "fyj_pur_back";
		}else if(type == '3'){
			where_sql = "fyj_product_out.fyj_out_id = ?";
			fun_id = "fyj_product_out";
		}else if(type == '4'){
			where_sql = "fyj_sales_back.fyj_back_id = ?";
			fun_id = "fyj_sales_back";
		}else if(type == '5'){
			where_sql = "fyj_product_in.fyj_in_id = ?";
			fun_id = "fyj_product_in";
		}else if(type == '6'){
			where_sql = "fyj_other_in.fyj_in_id = ?";
			fun_id = "fyj_other_in";
		}else if(type == '7'){
			where_sql = "fyj_other_out.fyj_out_id = ?";
			fun_id = "fyj_other_out";
		}else if(type == '8'||type == '9'){
			where_sql = "fyj_product_move.fyj_move_id = ?";
			fun_id = "fyj_product_move";
		}else if(type == '10'||type == '11'){
			where_sql = "fyj_product_split.fyj_split_id = ?";
			fun_id = "fyj_product_split";
		}else if(type == '12'||type == '13'){
			where_sql = "fyj_product_pd.fyj_pd_id = ?";
			fun_id = "fyj_product_pd";
		}else if(type == '14'){
			where_sql = "fyj_product_store_init.fyj_init_id = ?";
			fun_id = "product_store_init_list";
		}else if(type == '15'){
			where_sql = "fyj_work_pick.fyj_pick_id = ?";
			fun_id = "fyj_work_pick";
		}else if(type == '16'){
			where_sql = "fyj_work_pick_back.fyj_back_id = ?";
			fun_id = "fyj_work_pick_back";
		}else if(type == '17'||type == '18'||type == '19'||type == '20'||type == '21'){
			where_sql = "fyj_product_pick_out.fyj_out_id = ?";
			fun_id = "fyj_product_pick_out";
		}else if(type == '22'){
			where_sql = "fyj_product_borrow.fyj_borrow_id = ?";
			fun_id = "fyj_product_borrow";
		}else if(type == '23'){
			where_sql = "fyj_product_return.fyj_return_id = ?";
			fun_id = "fyj_product_return";
		}else if(type == '25'){
			where_sql = "fyj_entrust_in.fyj_in_id = ?";
			fun_id = "fyj_entrust_in";
		}else if(type == '26'){
			where_sql = "fyj_entrust_back.fyj_back_id = ?";
			fun_id = "fyj_entrust_back";
		}else if(type == '27'){
			where_sql = "fyj_entrust_mat_out.fyj_out_id = ?";
			fun_id = "fyj_entrust_mat_out";
		}else if(type == '28'){
			where_sql = "fyj_entrust_mat_back.fyj_back_id = ?";
			fun_id = "fyj_entrust_mat_back";
		}else if(type == '29'){
			where_sql = "fyj_work_replenish.fyj_replenish_id = ?";
			fun_id = "fyj_work_replenish";
		}else if(type == '30'){
			where_sql = "fyj_work_replenish_back.fyj_back_id = ?";
			fun_id = "fyj_work_replenish_back";
		}
     	var pageParams={
			whereSql:where_sql,
			whereValue:main_id,
			whereType:'string'
		};
		Jxstar.createNode(fun_id, pageParams);
	},
	showOrder: function(type,order_id){
		//通过fyj_Store_id
		var where_sql="";
		var fun_id = "";
		if(type == '1'||type == '2'||type == '17'){
			where_sql = "fyj_pur_order.fyj_order_id = ?";
			fun_id = "fyj_pur_order";
		}else if(type == '3'||type == '4'||type == '18'){
			where_sql = "fyj_sales_order.fyj_order_id = ?";
			fun_id = "fyj_sales_order";
		}else if(type == '25'||type == '26'||type == '27'||type == '28'){
			where_sql = "fyj_entrust_order.fyj_order_id = ?";
			fun_id = "fyj_entrust_order";
		}else{
			return false;
		}
     	var pageParams={
			whereSql:where_sql,
			whereValue:order_id,
			whereType:'string'
		};
		Jxstar.createNode(fun_id, pageParams);
	},
	toOrder: function(type,id){
		var where_sql="";
		var fun_id = "";
		if (type == '1'){//采购入库单
			where_sql = "fyj_pur_in.fyj_in_id = ?";
			fun_id = "fyj_pur_in";
		}else if (type == '2'){//采购退货单
			where_sql = "fyj_pur_back.fyj_back_id = ?";
			fun_id = "fyj_pur_back";
		}else if (type == '3'){//销售出库单
			where_sql = "fyj_product_out.fyj_out_id = ?";
			fun_id = "fyj_product_out";
		}
		else if (type == '4'){//销售退货单
			where_sql = "fyj_sales_back.fyj_back_id = ?";
			fun_id = "fyj_sales_back";
		}
		else if (type == '5'){//委外入库单
			where_sql = "fyj_entrust_in.fyj_in_id = ?";
			fun_id = "fyj_entrust_in";
		}
		else if (type == '6'){//委外退货单
			where_sql = "fyj_entrust_back.fyj_back_id = ?";
			fun_id = "fyj_entrust_back";
		}
		else if (type == '7'){//委外物料出库单
			where_sql = "fyj_entrust_mat_out.fyj_out_id = ?";
			fun_id = "fyj_entrust_mat_out";
		}
		else if (type == '8'){//委外物料退货单
			where_sql = "fyj_entrust_mat_back.fyj_back_id = ?";
			fun_id = "fyj_entrust_mat_back";
		}
		else if (type == '9'){//工序委外入库单
			where_sql = "fyj_process_entrust_in.fyj_in_id = ?";
			fun_id = "fyj_process_entrust_in";
		}
		else if (type == '10'){//工序委外退货单
			where_sql = "fyj_process_entrust_back.fyj_back_id = ?";
			fun_id = "fyj_process_entrust_back";
		}else if (type == '11'){//产成品入库单
			where_sql = "fyj_product_in.fyj_in_id = ?";
			fun_id = "fyj_product_in";
		}
		else if (type == '12'){//其他入库单
			where_sql = "fyj_other_in.fyj_in_id = ?";
			fun_id = "fyj_other_in";
		}
		else if (type == '13'){//领用退仓单
			where_sql = "fyj_work_pick_back.fyj_back_id = ?";
			fun_id = "fyj_work_pick_back";
		}
		else if (type == '14'){//借用归还单
			where_sql = "fyj_product_return.fyj_return_id = ?";
			fun_id = "fyj_product_return";
		}
		else if (type == '15'){//补料退仓单
			where_sql = "fyj_work_replenish_back.fyj_back_id = ?";
			fun_id = "fyj_work_replenish_back";
		}
		else if (type == '16'){//其他出库单
			where_sql = "fyj_other_out.fyj_out_id = ?";
			fun_id = "fyj_other_out";
		}
		else if (type == '17'){//生产补料单
			where_sql = "fyj_work_replenish.fyj_replenish_id = ?";
			fun_id = "fyj_work_replenish";
		}
		else if (type == '18'){//货品借出单
			where_sql = "fyj_product_borrow.fyj_borrow_id = ?";
			fun_id = "fyj_product_borrow";
		}
		else if (type == '19'){//调拨单
			where_sql = "fyj_product_move.fyj_move_id = ?";
			fun_id = "fyj_product_move";
		}
		else if (type == '20'){//组装拆卸单
			where_sql = "fyj_product_split.fyj_split_id = ?";
			fun_id = "fyj_product_split";
		}
		else if (type == '21'){//货品上架
			where_sql = "fyj_product_up.fyj_up_id = ?";
			fun_id = "fyj_product_up";
		}
		else if (type == '22'){//货品下架
			where_sql = "fyj_product_down.fyj_down_id = ?";
			fun_id = "fyj_product_down";
		}
		else if (type == '23'){//拣货申请单
			where_sql = "fyj_product_pick_apply.fyj_apply_id = ?";
			fun_id = "fyj_product_pick_apply";
		}
		else if (type == '24'){//拣货单
			where_sql = "fyj_product_pick.fyj_pick_id = ?";
			fun_id = "fyj_product_pick";
		}
		else if (type == '25'){//拣货记录
			where_sql = "fyj_product_pick_app.fyj_app_id = ?";
			fun_id = "fyj_product_pick_app";
		}
		else if (type == '26'){//拣货出库单
			where_sql = "fyj_product_pick_out.fyj_out_id = ?";
			fun_id = "fyj_product_pick_out";
		}else if (type == '27'){//领用出库单
			where_sql = "fyj_work_pick.fyj_pick_id = ?";
			fun_id = "fyj_work_pick";
		}else{
			return false;
		}
		var pageParams={
			whereSql:where_sql,
			whereValue:id,
			whereType:'string',
			showType:"form"
		};
		Jxstar.createNode(fun_id, pageParams);
	},
	showReport: function(type,id){
		var arr = id.split(",");
		var ids = "";
		for(var i = 0;i<arr.length;i++){
			var idstring = arr[i];
			if(idstring&&idstring.length>0){
				ids+="'"+idstring+"',";
			}
		}
		if(ids.length>0){
			ids = ids.substring(0,ids.length-1);
		}else{
			ids = "''";
		}
		var where_sql="";
		var fun_id = "";
		if (type == '1'){//工序检验报告
			where_sql = "fyj_process_quality.fyj_quality_id in ("+ids+")";
			fun_id = "fyj_process_quality";
		}else if (type == '2'){//完工检验报告
			where_sql = "fyj_work_quality.fyj_quality_id in ("+ids+")";
			fun_id = "fyj_work_quality";
		}else if (type == '3'){//工序巡检
			where_sql = "fyj_work_patrol.fyj_patrol_id in ("+ids+")";
			fun_id = "fyj_work_patrol";
		}else if (type == '4'){//委外质检报告
			where_sql = "fyj_entrust_quality.fyj_quality_id in ("+ids+")";
			fun_id = "fyj_entrust_quality";
		}else if (type == '5'){//工序委外质检报告
			where_sql = "fyj_process_entrust_quality.fyj_quality_id in ("+ids+")";
			fun_id = "fyj_process_entrust_quality";
		}else if (type == '6'){//采购质检报告
			where_sql = "fyj_pur_quality.fyj_quality_id in ("+ids+")";
			fun_id = "fyj_pur_quality";
		}else if (type == '7'){//生产工单
			where_sql = "fyj_work_order.fyj_work_id in ("+ids+")";
			fun_id = "fyj_work_order";
		}else if (type == '8'){//工序委外单
			where_sql = "fyj_process_entrust_order.fyj_order_id in ("+ids+")";
			fun_id = "fyj_process_entrust_order";
		}else if (type == '9'){//工序委外入库单
			where_sql = "fyj_process_entrust_in.fyj_in_id in ("+ids+")";
			fun_id = "fyj_process_entrust_in";
		}else if (type == '10'){//物料需求计划
			where_sql = "fyj_material_plan.fyj_plan_id in ("+ids+")";
			fun_id = "fyj_material_plan";
		}else if (type == '11'){//生产报工
			where_sql = "fyj_work_report.fyj_report_id in ("+ids+")";
			fun_id = "fyj_work_report";
		}else if (type == '12'){//委外入库单
			where_sql = "fyj_entrust_in.fyj_in_id in ("+ids+")";
			fun_id = "fyj_entrust_in";
		}else if (type == '13'){//工序委外入库单
			where_sql = "fyj_process_entrust_in.fyj_in_id in ("+ids+")";
			fun_id = "fyj_process_entrust_in";
		}else if (type == '14'){//采购入库单
			where_sql = "fyj_pur_in.fyj_in_id in ("+ids+")";
			fun_id = "fyj_pur_in";
		}else if (type == '15'){//委外退货单
			where_sql = "fyj_entrust_back.fyj_back_id in ("+ids+")";
			fun_id = "fyj_entrust_back";
		}else if (type == '16'){//委外物料出库单
			where_sql = "fyj_entrust_mat_out.fyj_out_id in ("+ids+")";
			fun_id = "fyj_entrust_mat_out";
		}else if (type == '17'){//委外物料退货单
			where_sql = "fyj_entrust_mat_back.fyj_back_id in ("+ids+")";
			fun_id = "fyj_entrust_mat_back";
		}else if (type == '18'){//拣货出库单
			where_sql = "fyj_product_pick_out.fyj_out_id in ("+ids+")";
			fun_id = "fyj_product_pick_out";
		}else if (type == '19'){//采购退货单
			where_sql = "fyj_pur_back.fyj_back_id in ("+ids+")";
			fun_id = "fyj_pur_back";
		}else if (type == '20'){//工序委外退货单
			where_sql = "fyj_process_entrust_back.fyj_back_id in ("+ids+")";
			fun_id = "fyj_process_entrust_back";
		}else if (type == '21'){//生产补料清单
			where_sql = "fyj_work_pick_apply.fyj_apply_id in ("+ids+")";
			fun_id = "fyj_work_pick_apply";
		}else{
			return false;
		}
		var pageParams={
			whereSql:where_sql,
			whereValue:'',
			whereType:'',
			showType:"form"
		};
		Jxstar.createNode(fun_id, pageParams);
	},
	showPurEntrustOrder: function(type,id){
		var where_sql="";
		var fun_id = "";
		if(type == '1'){
			where_sql = "fyj_pur_order.fyj_order_id = ?";
			fun_id = "fyj_pur_order";
		}else if(type == '2'){
			where_sql = "fyj_entrust_order.fyj_order_id = ?";
			fun_id = "fyj_entrust_order";
		}else if(type == '3'){
			where_sql = "fyj_process_entrust_order.fyj_order_id = ?";
			fun_id = "fyj_process_entrust_order";
		}else{
			return false;
		}
		var pageParams={
			whereSql:where_sql,
			whereValue:id,
			whereType:'string'
		};
		Jxstar.createNode(fun_id, pageParams);
	},
	showWorkCode: function(type,work_code){
		var where_sql="";
		var fun_id = "";
		if (type == '1'){//生产工单
			where_sql = "fyj_work_order.fyj_work_code = ?";
			fun_id = "fyj_work_order";
		}else{
			return false;
		}
		var pageParams={
			whereSql:where_sql,
			whereValue:work_code,
			whereType:'string'
		};
		Jxstar.createNode(fun_id, pageParams);
	},
	showBatch: function(batch_code,product_id){
     	var pageParams={
			whereSql:'fyj_store_location.fyj_product_id = ? and fyj_store_location.fyj_batch_code = ?',
			whereValue:product_id+";"+batch_code,
			whereType:'string;string'
		};
		Jxstar.createNode('fyj_store_location', pageParams);
	},
    showOutPick: function(fyj_out_id,fyj_src_type){
        var self = this; 
		var nodeId = '';
		var where_sql = "";
		if(fyj_src_type == '2'){
			nodeId = 'fyj_product_out';
			where_sql = 'fyj_out_id = ?';
		}else if(fyj_src_type == '3'){
			nodeId = 'fyj_other_out';
			where_sql = 'fyj_out_id = ?';
		}else if(fyj_src_type == '4'){
			nodeId = 'fyj_work_pick';
			where_sql = 'fyj_pick_id = ?';
		}else if(fyj_src_type == '5'){
			nodeId = 'fyj_pur_back';
			where_sql = 'fyj_back_id = ?';
		}else if(fyj_src_type == '1'){
			nodeId = 'fyj_product_pick_apply';
			where_sql = 'fyj_apply_id = ?';
		}else if(fyj_src_type == '6'||fyj_src_type == '99'){
			nodeId = 'fyj_product_borrow';
			where_sql = 'fyj_borrow_id = ?';
		}
        var pageParam = {
            //pageType: 'form', 
            whereSql: where_sql,
            whereValue: fyj_out_id,
            whereType: "string"
        };
        Jxstar.createNode(nodeId, pageParam);
    },
    showPick: function(fyj_pick_id){
        var self = this; 
        var nodeId='fyj_product_pick';
        var pageParam = {
            //pageType: 'form', 
            whereSql: 'fyj_pick_id = ?',
            whereValue: fyj_pick_id,
            whereType: "string"
        };
        Jxstar.createNode(nodeId, pageParam);
    },
    showPickApply: function(fyj_apply_id){
        var self = this;
        var nodeId='fyj_product_pick_apply';
        var pageParam = {
           // pageType: 'form', 
            whereSql: 'fyj_apply_id = ?',
            whereValue: fyj_apply_id,
            whereType: "string"
        };
        Jxstar.createNode(nodeId, pageParam);
    },
    showProductBorrow: function(fyj_borrow_id){
        var self = this;
        var nodeId='fyj_product_borrow';
        var pageParam = {
           // pageType: 'form', 
            whereSql: 'fyj_borrow_id = ?',
            whereValue: fyj_borrow_id,
            whereType: "string"
        };
        Jxstar.createNode(nodeId, pageParam);
    },
	showTest: function(elem,store_id){
		var is_show = elem.getAttribute("is_show");
		var val = elem.getAttribute("val");
		if(is_show == '0'){
			elem.innerHTML = val;
			elem.setAttribute("is_show","1");
		}else{
			elem.innerHTML = '0';
			elem.setAttribute("is_show","0");
		}
	},
	/**
	* 延迟
	* m 毫秒数
	**/
	sleep:function (m){
		for(var t = Date.now();Date.now() - t <= m;);
	}
});