Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'*货品编码', width:158, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			maxLength:100, name:'fyj_product_store_init_det__fyj_product_code', 
			editable:true, hcss:'color:#0077FF;', allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			listeners:{afterrender: function(combo) {
				JxSelect.initCombo('product_store_init_det', combo, 'node_product_store_init_det_editgrid');
			}}
		})}, field:{name:'fyj_product_store_init_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:245, sortable:true}, field:{name:'fyj_product_store_init_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:140, sortable:true}, field:{name:'fyj_product_store_init_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_product_store_init_det__fyj_product_type',type:'string'}},
	{col:{header:'*单位', width:46, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TriggerField({
			maxLength:50,
			editable:false, allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_product_unit_det", "layoutPage":"", "sourceField":"fyj_base_product_unit_det.fyj_type_unit;", "targetField":"fyj_product_store_init_det.fyj_unit;", "whereSql":"fyj_base_product_unit_det.fyj_product_id = ?", "whereValue":"[fyj_product_store_init_det__fyj_product_id]", "whereType":"string", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_product_store_init_det.fyj_unit"};
				JxSelect.createSelectWin(selcfg, this, 'node_product_store_init_det_editgrid');
			}
		})}, field:{name:'fyj_product_store_init_det__fyj_unit',type:'string'}},
	{col:{header:'*数量', width:100, sortable:true, defaultval:'0', align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_store_init_det__fyj_init_num',type:'float'}},
	{col:{header:'入库库位编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_store_init_det__fyj_location_code',type:'string'}},
	{col:{header:'单价', width:100, sortable:true, defaultval:'0', align:'right',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_store_init_det__fyj_price',type:'float'}},
	{col:{header:'金额', width:100, sortable:true, defaultval:'0', align:'right',
		editable:false,
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_store_init_det__fyj_money',type:'float'}},
	{col:{header:'批号', width:100, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.ComboBox({
			maxLength:50, name:'fyj_product_store_init_det__fyj_batch_code', 
			editable:true, hcss:'color:#2E6DA4;',
			triggerClass:'x-form-search-trigger', 
			listeners:{afterrender: function(combo) {
				JxSelect.initCombo('product_store_init_det', combo, 'node_product_store_init_det_editgrid');
			}}
		})}, field:{name:'fyj_product_store_init_det__fyj_batch_code',type:'string'}},
	{col:{header:'入库库位名称', width:100, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TriggerField({
			maxLength:50,
			editable:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_house", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_house.fyj_house_id;fyj_house_name;fyj_house_code;", "targetField":"fyj_product_store_init_det.fyj_location_id;fyj_location_name;fyj_location_code;", "whereSql":"fyj_base_house.fyj_house_type in ('1','2') and fyj_base_house.fyj_house_id like concat (?,'%')", "whereValue":"{fyj_product_store_init__fyj_house_id}", "whereType":"string", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_product_store_init_det.fyj_location_name"};
				JxSelect.createSelectWin(selcfg, this, 'node_product_store_init_det_editgrid');
			}
		})}, field:{name:'fyj_product_store_init_det__fyj_location_name',type:'string'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_store_init_det__fyj_use_batch',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_store_init_det__fyj_use_sn',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_store_init_det__fyj_use_shelf',type:'string'}},
	{col:{header:'保质期', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_product_store_init_det__fyj_shelf_life',type:'int'}},
	{col:{header:'保质期单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_store_init_det__fyj_shelf_unit',type:'string'}},
	{col:{header:'生产日期', width:100, sortable:true, align:'center',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.DateField({
			format: 'Y-m-d',
			minValue: '1900-01-01'
		}),
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_store_init_det__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:100, sortable:true, align:'center',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.DateField({
			format: 'Y-m-d',
			minValue: '1900-01-01'
		}),
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_store_init_det__fyj_invalid_date',type:'date'}},
	{col:{header:'备注', width:231, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_product_store_init_det__fyj_det_memo',type:'string'}},
	{col:{header:'初始化单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_store_init_det__fyj_init_id',type:'string'}},
	{col:{header:'入库库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_store_init_det__fyj_location_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_store_init_det__fyj_product_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_store_init_det__fyj_det_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'product_store_init_det'
	};
	
	
	config.initpage = function(gridNode){
	var grid = gridNode.page;
	var event = gridNode.event;
	//表格编辑后事件
	grid.on('afteredit', function(e) {
		if(e.field =='fyj_product_store_init_det__fyj_init_num'){
			var init_num = e.record.get('fyj_product_store_init_det__fyj_init_num')//入库数量
            var fyj_price = e.record.get('fyj_product_store_init_det__fyj_price')//单价
			if(parseFloat(init_num)<=0){
				JxHint.alert(jx.project.tip49);//数量填写有误
				e.record.set('fyj_product_store_init_det__fyj_init_num','');//入库数量
				return false;
			}else{
                e.record.set('fyj_product_store_init_det__fyj_money',parseFloat(init_num)*parseFloat(fyj_price));
            }
		}
        if(e.field =='fyj_product_store_init_det__fyj_price'){
			var init_num = e.record.get('fyj_product_store_init_det__fyj_init_num')//入库数量
            var fyj_price = e.record.get('fyj_product_store_init_det__fyj_price')//单价
			if(parseFloat(fyj_price)<=0){
				JxHint.alert(jx.project.tip32);//单价填写有误
				e.record.set('fyj_product_store_init_det__fyj_price','');//单价
				return false;
			}else{
                e.record.set('fyj_product_store_init_det__fyj_money',parseFloat(init_num)*parseFloat(fyj_price));
            }
		}
		if(e.field == 'fyj_product_store_init_det__fyj_product_date'){
			var fyj_shelf_life = e.record.get('fyj_product_store_init_det__fyj_shelf_life');
			var fyj_shelf_unit = e.record.get('fyj_product_store_init_det__fyj_shelf_unit');
			var fyj_product_date = e.record.get('fyj_product_store_init_det__fyj_product_date');
			var date = new Date(fyj_product_date.toDateString());
			var a = date.setDate(date.getDate());
			if(fyj_shelf_unit == '1'){
				var date_year = date.setFullYear(date.getFullYear() + fyj_shelf_life);
				var date_new = new Date(date_year);
				e.record.set('fyj_product_store_init_det__fyj_invalid_date',date_new);
			}
			if(fyj_shelf_unit == '2'){
				var date_month = date.setMonth((date.getMonth() + fyj_shelf_life));
				var date_new = new Date(date_month);
				e.record.set('fyj_product_store_init_det__fyj_invalid_date',date_new);
			}
			if(fyj_shelf_unit == '3'){
				var date_day = date.setDate(date.getDate() + fyj_shelf_life);
				var date_new = new Date(date_day);
				e.record.set('fyj_product_store_init_det__fyj_invalid_date',date_new);
			}
		}
	});

	grid.on('beforeedit', function(e) {
		//JxHint.alert("入库数量填写有误");
		var fyj_use_batch = e.record.get('fyj_product_store_init_det__fyj_use_batch');
		var fyj_use_shelf = e.record.get('fyj_product_store_init_det__fyj_use_shelf');
		var is_order_imp = e.record.get('fyj_product_store_init_det__is_order_imp');
		if (e.field == 'fyj_product_store_init_det__fyj_batch_code') {
			if (fyj_use_batch == '0'){
				return false;
			}
		}
		if(e.field == 'fyj_product_store_init_det__fyj_product_code'){
			if(is_order_imp == '0'){
				return false;
			}
		}
		if (e.field == 'fyj_product_store_init_det__fyj_shelf_life') {
			if (fyj_use_shelf == '0'){
				return false;
			}
		}
		
		if (e.field == 'fyj_product_store_init_det__fyj_shelf_unit') {
			if (fyj_use_shelf == '0'){
				return false;
			}
		}
		
		if (e.field == 'fyj_product_store_init_det__fyj_product_date') {
			if (fyj_use_shelf == '0'){
				return false;
			}
		}
		
		if (e.field == 'fyj_product_store_init_det__fyj_invalid_date') {
			if (fyj_use_shelf == '0'){
				return false;
			}
		}
	});
};


config.eventcfg = {
    //生成序列号
    createCode: function(){
        var self = this;
        var event = self.grid.gridNode.event;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        var record=records[0];
        var fyj_det_id = record.get('fyj_product_store_init_det__fyj_det_id');
        var fyj_use_sn = record.get('fyj_product_store_init_det__fyj_use_sn');
        if(fyj_use_sn == '0'){
            JxHint.alert(jx.project.tip50);//此货品没有开启序列号管理，不需要生成序列号
            return false;
        }
        var fyj_init_num = record.get('fyj_product_store_init_det__fyj_init_num');
        if(parseFloat(fyj_init_num)<=0){
            JxHint.alert(jx.project.tip51);//请填写数量
            return false;
        }
        var params = 'funid=product_store_init_det&eventcode=createCode&fyj_det_id='+fyj_det_id;
        //alert(params);
        var endcall = function(){
            self.grid.getStore().reload();
        }
		Request.postRequest(params, endcall);
    },
    //查看序列号
    showCode: function(){
        var self = this;
        var event = self.grid.gridNode.event;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        var record=records[0];
        var src_id = record.get('fyj_product_store_init_det__fyj_det_id');
        var fyj_det_id = record.get('fyj_product_store_init_det__fyj_det_id');
        var fyj_use_sn = record.get('fyj_product_store_init_det__fyj_use_sn');
        if(fyj_use_sn == '0'){
            JxHint.alert(jx.project.tip20);//此货品没有开启序列号管理，无序列号查看
            return false;
        }
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_auditing = pform.get('fyj_product_store_init__fyj_auditing');
        var fyj_init_id = pform.get('fyj_product_store_init__fyj_init_id');
        window.main_id = fyj_init_id;
        window.auditing = fyj_auditing;
        window.src_id = fyj_det_id;
        window.grid = self.grid;
        var where_sql = 'fyj_order_sn.fyj_src_det_id = ?';
		var where_type = 'string';
		var where_value = src_id;
        //加载数据
		var hdcall = function(grid) {
			//设置外键值与目标功能ID
			grid.destGrid = self.grid;
			//删除GRID的自定义参数
			grid.on('beforedestroy', function(gp){
				gp.destSrcdetId = null;		delete gp.destSrcdetId;
				gp.destSrcId = null;		delete gp.destSrcId;
				gp.destGrid = null;			delete gp.destGrid;
   				gp = null;
				return true;
			});	
			//显示数据
			JxUtil.delay(500, function(){
                grid.fkValue = src_id;
				Jxstar.loadData(grid, {where_sql:where_sql, where_value:where_value, where_type:where_type});
			});
		};

		//打开&显示序列号
		var define = Jxstar.findNode('fyj_order_sn_init');
		Jxstar.showData({
			filename: define.gridpage, //define.layout
			title: define.nodetitle,
			pagetype: 'editgrid',
			nodedefine: define,
			callback: hdcall
		});
    }
}
		
	return new Jxstar.GridNode(config);
}