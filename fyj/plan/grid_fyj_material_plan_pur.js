Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'货品编码', width:165, sortable:true}, field:{name:'fyj_material_plan_work__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:168, sortable:true}, field:{name:'fyj_material_plan_work__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:171, sortable:true}, field:{name:'fyj_material_plan_work__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:171, sortable:true}, field:{name:'fyj_material_plan_work__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:43, sortable:true}, field:{name:'fyj_material_plan_work__fyj_unit',type:'string'}},
	{col:{header:'建议数', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_material_plan_work__fyj_work_num',type:'float'}},
	{col:{header:'类型', width:100, sortable:true, hidden:true}, field:{name:'fyj_material_plan_work__fyj_deal_type',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_material_plan_work__fyj_det_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_material_plan_work__fyj_product_id',type:'string'}},
	{col:{header:'计划单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_material_plan_work__fyj_plan_id',type:'string'}},
	{col:{header:'订单号', width:100, sortable:true}, field:{name:'fyj_material_plan_work__fyj_order_code',type:'string'}},
	{col:{header:'客户名称', width:100, sortable:true}, field:{name:'fyj_material_plan_work__fyj_customer_name',type:'string'}},
	{col:{header:'客户编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_material_plan_work__fyj_customer_code',type:'string'}},
	{col:{header:'客户订单号', width:100, sortable:true, hidden:true}, field:{name:'fyj_material_plan_work__fyj_customer_order',type:'string'}},
	{col:{header:'客户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_material_plan_work__fyj_customer_id',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_material_plan_work__fyj_order_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '0',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_material_plan_pur'
	};
	
	
	config.eventcfg = {
    //使用已有库存按钮
    changeStore: function () {
        var self = this;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        var fyj_work_num = records[0].get('fyj_material_plan_work__fyj_work_num');//建议数
        var fyj_det_id = records[0].get('fyj_material_plan_work__fyj_det_id');
       	Ext.MessageBox.prompt(jx.base.hint, jx.project.tip117, function(btn, text) {
			if (btn != 'ok') return;
			if (text.length == 0 || isNaN(text)||parseFloat(text)<=0) {
				JxHint.alert(jx.project.tip118);
				return;
			}   
        var endcall = function (data) {
            self.grid.getStore().reload();
            var fyj_det_id = data.fyj_det_id;
            //转库存成功，刷新
            if (fyj_det_id && fyj_det_id != '') {
                self.grid.getStore().reload();
                
            }
        };
        //发送请求
        var params = 'funid=fyj_material_plan_pur&fyj_det_id='+fyj_det_id+'&fyj_work_num='+text+'&eventcode=changeStore';        
        Request.postRequest(params, endcall);
        },null,null,fyj_work_num);
    },
    
    //转生产按钮
    changeWork: function () {
        var self = this;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        var fyj_work_num = records[0].get('fyj_material_plan_work__fyj_work_num');//建议数
        var fyj_det_id = records[0].get('fyj_material_plan_work__fyj_det_id');
       	Ext.MessageBox.prompt(jx.base.hint, jx.project.tip117, function(btn, text) {
			if (btn != 'ok') return;
			if (text.length == 0 || isNaN(text)||parseFloat(text)<=0) {
				JxHint.alert(jx.project.tip118);
				return;
			}   
        var endcall = function (data) {
            self.grid.getStore().reload();
            var fyj_det_id = data.fyj_det_id;
            //转库存成功，刷新
            if (fyj_det_id && fyj_det_id != '') {
                self.grid.getStore().reload();
                
            }
        };
        //发送请求
        var params = 'funid=fyj_material_plan_pur&fyj_det_id='+fyj_det_id+'&fyj_work_num='+text+'&eventcode=changeWork';        
        Request.postRequest(params, endcall);
        },null,null,fyj_work_num);
    },
    
    //转委外按钮
    changeEntrust: function () {
        var self = this;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        var fyj_work_num = records[0].get('fyj_material_plan_work__fyj_work_num');//建议数
        var fyj_det_id = records[0].get('fyj_material_plan_work__fyj_det_id');
       	Ext.MessageBox.prompt(jx.base.hint, jx.project.tip117, function(btn, text) {
			if (btn != 'ok') return;
			if (text.length == 0 || isNaN(text)||parseFloat(text)<=0) {
				JxHint.alert(jx.project.tip118);
				return;
			}   
        var endcall = function (data) {
            self.grid.getStore().reload();
            var fyj_det_id = data.fyj_det_id;
            //转库存成功，刷新
            if (fyj_det_id && fyj_det_id != '') {
                self.grid.getStore().reload();
                
            }
        };
        //发送请求
        var params = 'funid=fyj_material_plan_pur&fyj_det_id='+fyj_det_id+'&fyj_work_num='+text+'&eventcode=changeEntrust';        
        Request.postRequest(params, endcall);
        },null,null,fyj_work_num);
    }
}
		
	return new Jxstar.GridNode(config);
}